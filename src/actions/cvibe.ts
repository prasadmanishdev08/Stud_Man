"use server"

import { createClient } from "@/lib/supabase/server"
import { google } from "@ai-sdk/google"
import { generateText } from "ai"
import pdf from "pdf-parse"

export async function analyzeResumeAction(formData: FormData) {
    try {
        const supabase = await createClient()
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            return { success: false, error: "Unauthorized" }
        }

        const file = formData.get('resume') as File
        if (!file) {
            return { success: false, error: "No file uploaded" }
        }

        // 1. Convert File to Buffer for pdf-parse
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // 2. Extract Text
        let resumeText = ""
        try {
            const pdfData = await pdf(buffer)
            resumeText = pdfData.text
        } catch (err) {
            console.error("PDF Parsing Error:", err)
            return { success: false, error: "Could not read PDF. Please ensure it is not password protected." }
        }

        if (!resumeText || resumeText.trim().length < 100) {
            return { success: false, error: "Resume appears empty or too short for analysis." }
        }

        // 3. AI Analysis
        const prompt = `
    Analyze the following resume text and provide an ATS optimization report.
    RESUME TEXT:
    ${resumeText}

    Return a JSON object with exactly this structure:
    {
      "ats_score": number (0-100),
      "feedback": [
        {
          "category": "Experience" | "Skills" | "Formatting" | "Impact",
          "suggestion": string,
          "priority": "High" | "Medium" | "Low"
        }
      ]
    }
    Ensure the feedback is specific and actionable. Limit to 5-6 key improvements.
    `

        const result = await generateText({
            model: google('gemini-1.5-flash'), // Using 1.5 flash for efficiency
            prompt,
            system: "You are a senior technical recruiter and ATS optimization expert. You provide blunt, high-impact career advice.",
        })

        let analysisData
        try {
            // Find JSON block in AI response
            const jsonMatch = result.text.match(/\{[\s\S]*\}/)
            if (!jsonMatch) throw new Error("No JSON found")
            analysisData = JSON.parse(jsonMatch[0])
        } catch (err) {
            console.error("AI Result Parsing Error:", err, result.text)
            return { success: false, error: "AI failed to generate a structured report. Try again." }
        }

        // 4. Save to Database (Optional: Upload file to storage first)
        // For now, we'll just save the analysis
        const { data: resumeAnalysis, error: dbError } = await supabase
            .from('resume_analyses')
            .insert({
                user_id: user.id,
                resume_url: 'uploaded_file', // Placeholder until real storage logic
                ats_score: analysisData.ats_score,
                feedback: analysisData.feedback
            })
            .select()
            .single()

        if (dbError) {
            console.error("Database Error:", dbError)
        }

        return { success: true, data: analysisData }

    } catch (error: any) {
        console.error("Resume Analysis Error:", error)
        return { success: false, error: error.message || "An error occurred during analysis" }
    }
}
