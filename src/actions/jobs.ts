'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import pdf from 'pdf-parse/lib/pdf-parse.js';

export async function getApplications() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data, error } = await supabase
        .from('applications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
    
    if (error) {
        console.error('Error fetching applications (FULL):', JSON.stringify(error, null, 2))
        return []
    }
    return data
}

export async function createApplication(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { error: 'Unauthorized' }

    const company_name = formData.get('company_name') as string
    const job_title = formData.get('job_title') as string
    const status = formData.get('status') as string
    const job_url = formData.get('job_url') as string
    const salary_range = formData.get('salary_range') as string
    const location = formData.get('location') as string

    const { error } = await supabase.from('applications').insert({
        user_id: user.id,
        company_name,
        job_title,
        status,
        job_url: job_url || null,
        salary_range: salary_range || null,
        location: location || null,
        applied_date: status === 'Applied' ? new Date().toISOString() : null
    })

    if (error) return { error: error.message }
    revalidatePath('/dashboard/jobs')
    return { success: true }
}

export async function updateApplicationStatus(id: string, newStatus: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('applications')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id)
    
    if (error) return { error: error.message }
    revalidatePath('/dashboard/jobs')
    return { success: true }
}

export async function deleteApplication(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('applications').delete().eq('id', id)
    
    if (error) return { error: error.message }
    revalidatePath('/dashboard/jobs')
    return { success: true }
}

export async function analyzeResume(formData: FormData) {
  try {
    const file = formData.get('resume') as File;
    if (!file) {
      throw new Error('No file uploaded');
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Extract text from PDF
    const data = await pdf(buffer);
    const resumeText = data.text;

    // Analyze with Gemini
    const { text } = await generateText({
      model: google('gemini-pro'),
      prompt: `You are an expert ATS (Applicant Tracking System) and Career Coach. 
      Analyze the following resume text and provide:
      1. An ATS Score (0-100).
      2. A list of missing keywords found in typical job descriptions for this role (infer the role from key skills).
      3. Specific, actionable improvements (formatting, content, metrics).
      
      Resume Text:
      ${resumeText}
      
      Format the output as a JSON object with keys: "score" (number), "missingKeywords" (array of strings), "improvements" (array of strings), "summary" (string).`,
    });

    // Clean up the response to ensure it's valid JSON
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    return { success: true, data: JSON.parse(cleanText) };

  } catch (error: any) {
    console.error('Error analyzing resume:', error);
    // Return specific error message for debugging
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: `Failed to analyze resume: ${errorMessage}` };
  }
}
