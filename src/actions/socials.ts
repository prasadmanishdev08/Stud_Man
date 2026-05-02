'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getSocials() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data, error } = await supabase
    .from('social_profiles')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Error fetching socials:', error)
    return []
  }

  return data
}

export async function createSocial(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Unauthorized' }

  const platform = formData.get('platform') as string
  const url = formData.get('url') as string

  if (!platform || !url) return { error: 'Platform and URL are required' }

  const { error } = await supabase.from('social_profiles').insert({
    user_id: user.id,
    platform,
    username: '',
    url
  })

  if (error) {
    console.error('Error creating social link:', error)
    return { error: error.message }
  }

  revalidatePath('/dashboard/socials')
  revalidatePath('/dashboard/social-space')
  return { success: true }
}

export async function deleteSocial(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('social_profiles').delete().eq('id', id)

  if (error) {
    console.error('Error deleting social link:', error)
    return { error: error.message }
  }

  revalidatePath('/dashboard/socials')
  revalidatePath('/dashboard/social-space')
  return { success: true }
}

export async function getLeetCodeStats(username: string) {
  try {
    const LEETCODE_GRAPHQL_ID = "https://leetcode.com/graphql"
    const query = `
      query userProblemsSolved($username: String!) {
        allQuestionsCount {
          difficulty
          count
        }
        matchedUser(username: $username) {
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
            totalSubmissionNum {
              difficulty
              count
              submissions
            }
          }
        }
      }
    `

    const response = await fetch(LEETCODE_GRAPHQL_ID, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
      },
      body: JSON.stringify({
        query,
        variables: { username },
      }),
      cache: 'no-store',
      next: { revalidate: 0 }
    })

    const result = await response.json()

    if (result.errors) {
      console.error('LeetCode API error:', result.errors)
      return null
    }

    if (!result.data.matchedUser) return null

    const acStats = result.data.matchedUser.submitStatsGlobal.acSubmissionNum
    const totalStats = result.data.matchedUser.submitStatsGlobal.totalSubmissionNum
    const allQuestions = result.data.allQuestionsCount

    const allAc = acStats.find((s: any) => s.difficulty === "All")
    const allTotal = totalStats.find((s: any) => s.difficulty === "All")

    return {
      totalSolved: allAc?.count || 0,
      easySolved: acStats.find((s: any) => s.difficulty === "Easy")?.count || 0,
      mediumSolved: acStats.find((s: any) => s.difficulty === "Medium")?.count || 0,
      hardSolved: acStats.find((s: any) => s.difficulty === "Hard")?.count || 0,
      totalQuestions: allQuestions.find((c: any) => c.difficulty === "All")?.count || 0,
      totalSubmissions: allTotal?.submissions || 0,
      acceptedSubmissions: allAc?.submissions || 0
    }
  } catch (error) {
    console.error('Failed to fetch LeetCode stats:', error)
    return null
  }
}

export async function getGitHubStats(username: string) {
  try {
    const GITHUB_URL = `https://api.github.com/users/${username}`;
    const response = await fetch(GITHUB_URL, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'StudMan-Platform'
      },
      cache: 'no-store',
      next: { revalidate: 0 }
    });

    if (!response.ok) {
      console.error(`GitHub API error: ${response.statusText}`);
      return null;
    }

    const data = await response.json();

    return {
      name: data.name,
      bio: data.bio,
      publicRepos: data.public_repos || 0,
      publicGists: data.public_gists || 0,
      followers: data.followers || 0,
      following: data.following || 0,
      avatarUrl: data.avatar_url,
      company: data.company,
      location: data.location,
      blog: data.blog,
    };
  } catch (error) {
    console.error('Failed to fetch GitHub stats:', error);
    return null;
  }
}

export async function getGitHubContributions(username: string) {
  try {
    // For now, we'll use a simplified mock or fetch recent events to count commits
    // if a full service integration isn't active.
    // But since we have the service, we'll try to use it if we can get a supabase client.
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
      .from('github_contributions')
      .select('date, count')
      .eq('user_id', user.id)
      .order('date', { ascending: true });

    if (error) {
      console.error('Error fetching contributions:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Failed to fetch GitHub contributions:', error);
    return [];
  }
}

export async function getLinkedInStats() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
      .from('coding_profiles')
      .select('username, connected_at')
      .eq('user_id', user.id)
      .eq('platform', 'linkedin')
      .single();

    if (error || !data) return null;

    return {
      name: data.username,
      connectedAt: data.connected_at
    };
  } catch (error) {
    console.error('Failed to fetch LinkedIn stats:', error);
    return null;
  }
}
