import { createClient } from '@/lib/supabase/server'

export type GlobalState = {
  user: any
  profile: any
  context: any
  stats: {
    todos_pending: number
    social_links: number
    applications: number
    skills_count: number
    incomplete_courses: number
    upcoming_exam: any | null
    hustle_heat: number
    flames: number
    todos_total: number
  }
}

export async function getGlobalState(): Promise<GlobalState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Unauthorized')
  }

  // Parallel data fetching for speed
  const [
    profileRes,
    contextRes,
    todosRes,
    socialsRes,
    jobsRes,
    skillsRes,
    coursesRes,
    nextExamRes,
    totalTodosRes
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('student_context').select('*').eq('user_id', user.id).single(),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('completed', false),
    supabase.from('social_profiles').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    supabase.from('applications').select('id', { count: 'exact', head: true }).eq('user_id', user.id).neq('status', 'Rejected'),
    supabase.from('skills').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    supabase.from('courses').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('status', 'Enrolled'),
    // Fetch nearest future exam
    supabase.from('exams').select('*').eq('user_id', user.id).gt('date', new Date().toISOString()).order('date', { ascending: true }).limit(1).single(),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('user_id', user.id)
  ])

  // Streak update logic - run once per session load
  try {
    await supabase.rpc('update_hustle_streak', { user_uuid: user.id })
    // Re-fetch profile to get updated streak/last_login
    const { data: updatedProfile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    if (updatedProfile) {
      profileRes.data = updatedProfile
    }
  } catch (err) {
    console.error('Streak update failed:', err)
  }

  return {
    user,
    profile: profileRes.data,
    context: contextRes.data,
    stats: {
      todos_pending: todosRes.count || 0,
      social_links: socialsRes.count || 0,
      applications: jobsRes.count || 0,
      skills_count: skillsRes.count || 0,
      incomplete_courses: coursesRes.count || 0,
      upcoming_exam: nextExamRes.data || null,
      hustle_heat: profileRes.data?.hustle_heat || 0,
      flames: profileRes.data?.flames || 0,
      todos_total: totalTodosRes.count || 0
    }
  }
}
