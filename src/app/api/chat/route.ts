import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { getGlobalState } from '@/lib/aggregator';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
      const { messages } = await req.json();

      // 1. Fetch "Brain" State
      let systemContext = '';
      try {
          const state = await getGlobalState();
          
          systemContext = `
          You are StudMan, an elite AI Career Mentor for a student.
          
          CURRENT STUDENT STATE:
          - Name: ${state.user?.email || 'Student'}
          - Year: ${state.context?.current_year || 'Unknown'} of ${state.context?.degree || 'College'}
          - Branch: ${state.context?.branch || 'Unknown'}
          - Career Goal: ${state.context?.dream_role || 'Undecided'}
          
          STATS:
          - Pending Tasks: ${state.stats.todos_pending}
          - Upcoming Exam: ${state.stats.upcoming_exam ? `${state.stats.upcoming_exam.name} on ${state.stats.upcoming_exam.date}` : 'None'}
          - Job Applications: ${state.stats.applications}
          - Social Score: ${state.stats.social_links > 2 ? 'Good' : 'Weak'}
          
          INSTRUCTIONS:
          - Be concise, direct, and motivating.
          - Use the stats above to give specific advice.
          - If they have an exam soon, tell them to study.
          - If they have low apps in Year 4, tell them to apply.
          - Do not be generic. Be their strategic partner.
          `;
      } catch (e) {
          console.error("Failed to fetch state for AI context", e);
          systemContext = "You are StudMan. The system context could not be loaded, so ask the user for details.";
      }

      // 2. Generate Text (Blocking) instead of Stream
      // Using 'gemini-2.5-flash' as seen in user's API capability list
      const result = await generateText({
        model: google('gemini-2.5-flash'),
        messages,
        system: systemContext,
      });

      return Response.json({ text: result.text });

  } catch (error: any) {
     console.error("AI Generation Error:", error);
     return Response.json({ 
         text: `System Error: ${error.message || 'Unknown Error'}. Check server logs.` 
     }, { status: 500 });
  }
}
