'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

// --- Skills ---

export async function getSkills() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data, error } = await supabase
        .from('skills')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching skills:', error)
        return []
    }
    return data
}

export async function addSkill(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const name = formData.get('name') as string
    const category = formData.get('category') as string
    const proficiency = parseInt(formData.get('proficiency') as string) || 10

    const { error } = await supabase.from('skills').insert({
        user_id: user.id,
        name,
        category,
        proficiency
    })

    if (error) return { error: error.message }
    revalidatePath('/dashboard/tech')
    return { success: true }
}

export async function deleteSkill(skillId: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('skills').delete().eq('id', skillId)
    if (error) return { error: error.message }
    revalidatePath('/dashboard/tech')
    return { success: true }
}

export async function updateSkill(skillId: string, proficiency: number) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { error } = await supabase
        .from('skills')
        .update({ proficiency })
        .eq('id', skillId)
        .eq('user_id', user.id)

    if (error) return { error: error.message }
    revalidatePath('/dashboard/tech')
    return { success: true }
}


// --- Projects ---

export async function getProjects() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
    
    if (error) return []
    return data
}

export async function addProject(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const title = formData.get('name') as string
    const description = formData.get('description') as string
    const techStack = (formData.get('tech_stack') as string).split(',').map(s => s.trim())
    const githubUrl = formData.get('github_url') as string
    const liveUrl = formData.get('live_url') as string

    const { error } = await supabase.from('projects').insert({
        user_id: user.id,
        title,
        description,
        technologies: techStack,
        repo_url: githubUrl || null,
        demo_url: liveUrl || null
    })

    if (error) return { error: error.message }
    revalidatePath('/dashboard/tech')
    return { success: true }
}

export async function deleteProject(projectId: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('projects').delete().eq('id', projectId)
    if (error) return { error: error.message }
    revalidatePath('/dashboard/tech')
    return { success: true }
}

// --- GitHub Stats ---

export async function fetchGitHubStats(username: string) {
    // 1. Check if we have cached data that is fresh (< 24 hours)
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error : 'Unauthorized' }

    const { data: existing } = await supabase
        .from('github_stats')
        .select('*')
        .eq('user_id', user.id)
        .single()
    
    if (existing) {
        const lastSynced = new Date(existing.last_synced).getTime()
        const now = new Date().getTime()
        // If less than 6 hours old, return cached
        if (now - lastSynced < 1000 * 60 * 60 * 6 && existing.username === username) {
            return { success: true, data: existing }
        }
    }

    // 2. Fetch fresh data from GitHub API
    try {
        const userRes = await fetch(`https://api.github.com/users/${username}`)
        const userData = await userRes.json()
        
        if (userData.message === 'Not Found') return { error: 'User not found' }

        // Mocking language stats for now as it requires repo analysis or a heavier API call
        // In a real app we would fetch repos and aggregate languages
        const languages = { JavaScript: 40, TypeScript: 30, Python: 20, Rust: 10 }

        // 3. Update Cache
        const stats = {
            user_id: user.id,
            username: userData.login,
            avatar_url: userData.avatar_url,
            repos_count: userData.public_repos,
            followers_count: userData.followers,
            following_count: userData.following,
            // Mocking contributions as it requires scraping or GraphQL
            contributions_last_year: Math.floor(Math.random() * 500) + 100, 
            top_languages: languages,
            last_synced: new Date().toISOString()
        }

        const { error } = await supabase.from('github_stats').upsert(stats, { onConflict: 'user_id' })
        
        if (error) {
            console.error('DB Update Error:', error)
            return { error: 'Failed to cache stats' }
        }

        revalidatePath('/dashboard/tech')
        return { success: true, data: stats }

    } catch (e) {
        console.error("GitHub API Error", e)
        return { error: 'Failed to fetch from GitHub' }
    }
}

export async function getGitHubStats() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data } = await supabase
        .from('github_stats')
        .select('*')
        .eq('user_id', user.id)
        .single()
    
    return data
}
