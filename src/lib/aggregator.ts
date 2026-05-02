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
    profile_power: number
    dsa_solved: number
    github_commits: number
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
    supabase.from('todos').select('id', { count: 'exact', head: true }).eq('user_id', user.id).eq('is_completed', false),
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

  const hustleHeat = profileRes.data?.hustle_heat || 0;
  const dsaSolvedCount = profileRes.data?.dsa_solved || 0;
  const githubCommitsCount = profileRes.data?.github_commits || 0;
  
  const powerScore = calculateProfilePower(
    profileRes.data,
    skillsRes.count || 0,
    totalTodosRes.count || 0,
    todosRes.count || 0,
    jobsRes.count || 0,
    socialsRes.count || 0,
    hustleHeat,
    dsaSolvedCount,
    githubCommitsCount
  );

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
      hustle_heat: hustleHeat,
      flames: profileRes.data?.flames || 0,
      todos_total: totalTodosRes.count || 0,
      profile_power: powerScore,
      dsa_solved: dsaSolvedCount,
      github_commits: githubCommitsCount
    }
  }
}

function calculateProfilePower(
  profile: any,
  skillsCount: number,
  todosTotal: number,
  todosPending: number,
  applicationsCount: number,
  socialLinksCount: number,
  hustleHeat: number,
  dsaSolved: number,
  githubCommits: number
): number {
  let score = 0;

  // 1. Profile Completeness (20 pts max)
  if (profile?.display_name && profile.display_name.length > 2) score += 5;
  if (socialLinksCount >= 1) score += 15;

  // 2. Skill Vault (20 pts max)
  if (skillsCount >= 1) score += 10;
  if (skillsCount >= 3) score += 10; 

  // 3. Tasks & Activity (20 pts max)
  if (todosTotal > 0) {
    const completedTasks = todosTotal - todosPending;
    const taskCompletionRate = completedTasks / todosTotal;
    score += Math.round(taskCompletionRate * 15);
  }
  if (hustleHeat > 0) score += 5;

  // 4. Job Applications (20 pts max)
  if (applicationsCount >= 1) score += 10;
  if (applicationsCount >= 3) score += 10; 

  // 5. DSA Problem Solving (15 pts max)
  if (dsaSolved > 0) score += 5;
  if (dsaSolved >= 50) score += 5;
  if (dsaSolved >= 150) score += 5;

  // 6. GitHub Activity (15 pts max)
  if (githubCommits > 0) score += 5;
  if (githubCommits >= 100) score += 5;
  if (githubCommits >= 500) score += 5;

  // Ensure bounds
  return Math.max(0, Math.min(100, score));
}

export function getRankTitle(powerScore: number): string {
  if (powerScore < 20) return "Novice Builder";
  if (powerScore < 40) return "Code Slinger";
  if (powerScore < 60) return "Emerging Pro";
  if (powerScore < 85) return "Cyber Elite";
  return "Zenith Master";
}

