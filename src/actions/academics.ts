'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

// --- Semesters ---

export async function getSemesters() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return []

  const { data, error } = await supabase
    .from('semesters')
    .select('*')
    .eq('user_id', user.id)
    .order('start_date', { ascending: false })

  if (error) {
    console.error('Error fetching semesters:', error)
    return []
  }

  return data
}

export async function createSemester(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const name = formData.get('name') as string
  const startDate = formData.get('start_date') as string
  const endDate = formData.get('end_date') as string

  const { error } = await supabase
    .from('semesters')
    .insert({
      user_id: user.id,
      name,
      start_date: startDate || null,
      end_date: endDate || null,
    })

  if (error) return { error: error.message }

  revalidatePath('/dashboard/academics')
  return { success: true }
}

export async function deleteSemester(semesterId: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('semesters').delete().eq('id', semesterId)
    
    if (error) return { error: error.message }
    revalidatePath('/dashboard/academics')
    return { success: true }
}

// --- Courses ---

export async function getCourses(semesterId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('semester_id', semesterId)
    .order('code', { ascending: true })

  if (error) {
    console.error('Error fetching courses:', error)
    return []
  }

  return data
}

export async function createCourse(semesterId: string, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const code = formData.get('code') as string
  const name = formData.get('name') as string
  const credits = parseInt(formData.get('credits') as string)
  const grade = formData.get('grade') as string
  const status = formData.get('status') as string

  const { error } = await supabase
    .from('courses')
    .insert({
      user_id: user.id,
      semester_id: semesterId,
      code,
      name,
      credits,
      grade,
      status
    })

  if (error) return { error: error.message }
  
  revalidatePath('/dashboard/academics')
  return { success: true }
}

export async function deleteCourse(courseId: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('courses').delete().eq('id', courseId)
    
    if (error) return { error: error.message }
    revalidatePath('/dashboard/academics')
    return { success: true }
}

// --- Exams ---

export async function getExams(courseId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exams')
    .select('*')
    .eq('course_id', courseId)
    .order('date', { ascending: true })

  if (error) {
    console.error('Error fetching exams:', error)
    return []
  }
  return data
}

export async function createExam(courseId: string, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const name = formData.get('name') as string
  const date = formData.get('date') as string

  const { error } = await supabase
    .from('exams')
    .insert({
      user_id: user.id,
      course_id: courseId,
      name,
      date
    })

  if (error) return { error: error.message }
  revalidatePath('/dashboard/academics')
  return { success: true }
}

export async function deleteExam(examId: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('exams').delete().eq('id', examId)
    if (error) return { error: error.message }
    revalidatePath('/dashboard/academics')
    return { success: true }
}

export async function getExamsForSemester(semesterId: string) {
  const supabase = await createClient()
  
  // First get course IDs for this semester
  const { data: courses } = await supabase
    .from('courses')
    .select('id')
    .eq('semester_id', semesterId)

  if (!courses || courses.length === 0) return []
  
  const courseIds = courses.map(c => c.id)

  const { data, error } = await supabase
    .from('exams')
    .select('*')
    .in('course_id', courseIds)
    .order('date', { ascending: true })

  if (error) {
    console.error('Error fetching semester exams:', error)
    return []
  }
  return data
}

