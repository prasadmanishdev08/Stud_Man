'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getTodos() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data, error } = await supabase
        .from('todos')
        .select('*')
        .eq('user_id', user.id)
        .order('completed', { ascending: true }) // uncompleted first
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching todos:', JSON.stringify(error, null, 2))
        return []
    }
    return data
}

export async function createTodo(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const title = formData.get('title') as string
    const priority = formData.get('priority') as string

    if (!title) return { error: 'Title required' }

    const { error } = await supabase.from('todos').insert({
        user_id: user.id,
        title,
        priority
    })

    if (error) return { error: error.message }
    revalidatePath('/dashboard')
    revalidatePath('/dashboard/tasks')
    return { success: true }
}

export async function toggleTodo(id: string, completed: boolean) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('todos')
        .update({ completed })
        .eq('id', id)

    if (error) return { error: error.message }
    revalidatePath('/dashboard')
    revalidatePath('/dashboard/tasks')
    return { success: true }
}

export async function deleteTodo(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('todos').delete().eq('id', id)

    if (error) return { error: error.message }
    revalidatePath('/dashboard/productivity')
    return { success: true }
}
