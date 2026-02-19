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

  const platform = formData.get('platform') as string
  const username = formData.get('username') as string
  const url = formData.get('url') as string

  if (!platform || !url) return

  await supabase.from('social_profiles').insert({
    user_id: user?.id,
    platform,
    username,
    url
  })

  revalidatePath('/dashboard/socials')
}

export async function deleteSocial(id: string) {
  const supabase = await createClient()
  await supabase.from('social_profiles').delete().eq('id', id)
  revalidatePath('/dashboard/socials')
}
