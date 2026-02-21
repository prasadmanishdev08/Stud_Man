'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getCalendarEvents() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return []

    const { data, error } = await supabase
        .from('calendar_events')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: true })

    if (error) {
        console.error('Error fetching calendar events:', error)
        return []
    }

    return data
}

export async function createCalendarEvent(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return { error: 'Not authenticated' }

    const title = formData.get('title') as string
    const date = formData.get('date') as string
    const description = formData.get('description') as string
    const type = formData.get('type') as string

    const { error } = await supabase
        .from('calendar_events')
        .insert({
            user_id: user.id,
            title,
            date,
            description: description || null,
            type: type || 'event'
        })

    if (error) return { error: error.message }

    revalidatePath('/dashboard/calendar')
    return { success: true }
}

export async function deleteCalendarEvent(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('calendar_events').delete().eq('id', id)

    if (error) return { error: error.message }
    revalidatePath('/dashboard/calendar')
    return { success: true }
}
