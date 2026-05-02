'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function addAchievement(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const title = formData.get('title') as string
    const description = formData.get('description') as string

    if (!title) return { error: 'Title required' }

    const { error } = await supabase
        .from('achievements')
        .insert({
            user_id: user.id,
            title,
            description
        })

    if (error) return { error: error.message }

    revalidatePath('/dashboard/social-space')
    return { success: true }
}

export async function getAchievements() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data } = await supabase
        .from('achievements')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    return data || []
}
