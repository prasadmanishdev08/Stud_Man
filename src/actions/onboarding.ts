'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export type OnboardingState = {
  success: boolean
  message: string
}

export async function saveStudentContext(prevState: OnboardingState | unknown, formData: FormData): Promise<OnboardingState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
      redirect('/login')
  }

  try {
    const current_year = parseInt(formData.get('current_year') as string)
    const semester = parseInt(formData.get('semester') as string)
    const branch = formData.get('branch') as string
    const target_role = formData.get('target_role') as string
    const risk_appetite = formData.get('risk_appetite') as string || 'balanced'
    
    // Strict validation
    if (isNaN(current_year)) throw new Error("Please select your Current Year.")
    if (isNaN(semester)) throw new Error("Please select your Current Semester.")
    if (!branch || branch.trim().length < 2) throw new Error("Please enter a valid Major/Branch.")
    if (!target_role) throw new Error("Please select a Target Role.")

    // Parse target companies from comma-separated string
    const target_companies_str = formData.get('target_companies') as string
    const target_companies = target_companies_str ? target_companies_str.split(',').map(s => s.trim()).filter(s => s.length > 0) : []
    
    console.log('[Onboarding] Starting update for user:', user.id);

    // Upsert Profile First (to satisfy FK)
    const profileRes = await supabase.from('profiles').upsert({ id: user.id }, { onConflict: 'id', ignoreDuplicates: true })
    if (profileRes.error) console.error('[Onboarding] Profile Error:', profileRes.error);

    // Upsert into student_context
    const { error } = await supabase
      .from('student_context')
      .upsert({
        user_id: user.id,
        current_year,
        semester,
        branch,
        target_role,
        target_companies,
        risk_appetite,
        updated_at: new Date().toISOString()
      })

    if (error) {
      console.error('[Onboarding] Context Error:', error)
      return { success: false, message: `Database Error: ${error.message}` }
    }

  } catch (error: unknown) {
    console.error('[Onboarding] Logic Error:', error)
    const errorMessage = error instanceof Error ? error.message : "Something went wrong"
    return { success: false, message: errorMessage }
  }

  // Success - Redirect must happen outside try/catch to avoid catching the NEXT_REDIRECT error
  console.log('[Onboarding] Success. Redirecting...');
  redirect('/dashboard')
}
