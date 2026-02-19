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
    upcoming_exam: any | null // Closest upcoming exam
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
    nextExamRes
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('student_context').select('*').eq('user_id', user.id).single(),
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('completed', false),
    supabase.from('social_profiles').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    supabase.from('applications').select('id', { count: 'exact', head: true }).eq('user_id', user.id).neq('status', 'Rejected'),
    supabase.from('skills').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
    supabase.from('courses').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('status', 'Enrolled'),
    // Fetch nearest future exam
    supabase.from('exams').select('*').eq('user_id', user.id).gt('date', new Date().toISOString()).order('date', { ascending: true }).limit(1).single()
  ])

  // Graceful fallback if tables don't exist yet or errors occur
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
      upcoming_exam: nextExamRes.data || null
    }
  }
}
