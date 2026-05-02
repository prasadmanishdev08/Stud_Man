'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function submitPost(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const file = formData.get('image') as File
    const caption = formData.get('caption') as string

    if (!file || file.size === 0) return { error: 'Image is required' }

    // Upload to Supabase Storage
    const fileExt = file.name.split('.').pop()
    const fileName = `${user.id}-${Date.now()}.${fileExt}`
    
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const { data: uploadData, error: uploadError } = await supabase
        .storage
        .from('post_images')
        .upload(fileName, buffer, {
            contentType: file.type
        })

    if (uploadError) return { error: uploadError.message }

    // Get public URL
    const { data: { publicUrl } } = supabase
        .storage
        .from('post_images')
        .getPublicUrl(fileName)

    // Insert into user_posts
    const { error: dbError } = await supabase
        .from('user_posts')
        .insert({
            user_id: user.id,
            image_url: publicUrl,
            caption: caption
        })

    if (dbError) return { error: dbError.message }

    revalidatePath('/dashboard/social-space')
    return { success: true }
}

export async function getUserPosts() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data } = await supabase
        .from('user_posts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    return data || []
}

export async function updateInstagramUrl(url: string) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const { error } = await supabase
        .from('profiles')
        .update({ instagram_url: url })
        .eq('id', user.id)

    if (error) return { error: error.message }
    revalidatePath('/dashboard/social-space')
    return { success: true }
}
