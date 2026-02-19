import { GlobalState } from '@/lib/aggregator'

export type Directive = {
  id: string
  type: 'FOCUS' | 'WARNING' | 'BLOCKER' | 'SUGGESTION'
  module: 'ACADEMICS' | 'JOBS' | 'SKILLS' | 'SOCIALS' | 'GENERAL'
  title: string
  description: string
  priority: number // 1 (Low) to 10 (Critical)
  actionLabel?: string
  actionUrl?: string
}

export function generateDirectives(state: GlobalState): Directive[] {
  const directives: Directive[] = []
  const { context, stats } = state // context might be null if not onboarded

  // Rule 0: Onboarding Gating
  if (!context) {
    return [{
      id: 'setup-required',
      type: 'BLOCKER',
      module: 'GENERAL',
      title: 'Brain Offline',
      description: 'I need to know your context to help you. Complete the setup.',
      priority: 10,
      actionLabel: 'Setup Profile',
      actionUrl: '/onboarding'
    }]
  }

  // --- ACADEMICS RULES ---

  // Exam Alert (High Priority)
  if (stats.upcoming_exam) {
      const examDate = new Date(stats.upcoming_exam.date)
      const now = new Date()
      const diffDays = Math.ceil((examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

      if (diffDays <= 3 && diffDays >= 0) {
          directives.push({
              id: 'exam-imminent',
              type: 'FOCUS',
              module: 'ACADEMICS',
              title: 'Exam Mode Activated',
              description: `Upcoming Exam: ${stats.upcoming_exam.name} in ${diffDays} day(s). Clear your schedule.`,
              priority: 10, // Top priority
              actionLabel: 'View Schedule',
              actionUrl: '/dashboard/academics'
          })
      } else if (diffDays <= 14) {
          directives.push({
              id: 'exam-prep',
              type: 'WARNING',
              module: 'ACADEMICS',
              title: 'Exam Preparation',
              description: `${stats.upcoming_exam.name} is in ${diffDays} days. Start reviewing notes now.`,
              priority: 7,
              actionLabel: 'View Schedule',
              actionUrl: '/dashboard/academics'
          })
      }
  }

  // --- CAREER & JOBS RULES ---

  // Placement Season Protocol (Year 3/4)
  if (context.current_year >= 3) {
    if (stats.applications < 5) {
      directives.push({
        id: 'job-hunt-urgency',
        type: 'FOCUS',
        module: 'JOBS',
        title: 'Application Deficit',
        description: `You only have ${stats.applications} active applications. Market average for Year ${context.current_year} is 15+.`,
        priority: 9,
        actionLabel: 'Track Applications',
        actionUrl: '/dashboard/jobs'
      })
    }
    
    // Resume/Social Check for Seniors
    if (stats.social_links < 2) {
       directives.push({
        id: 'invisible-profile',
        type: 'WARNING',
        module: 'SOCIALS',
        title: 'Recruiter Invisibility',
        description: 'Your digital footprint is weak. Add LinkedIn and GitHub immediately.',
        priority: 8,
        actionLabel: 'Fix Profile',
        actionUrl: '/dashboard/socials'
      })
    }
  }

  // --- SKILLS RULES ---

  // Early Career Skill Building (Year 1/2)
  if (context.current_year <= 2) {
      if (stats.skills_count < 3) {
           directives.push({
            id: 'build-stack',
            type: 'FOCUS',
            module: 'SKILLS',
            title: 'Empty Tech Stack',
            description: 'You need a "Spike" skill. Learn a core technology (e.g., React, Python) now.',
            priority: 6,
            actionLabel: 'Add Skills',
            actionUrl: '/dashboard/tech'
          })
      }
  }

  // --- PRODUCTIVITY RULES ---
  if (stats.todos_pending > 8) {
      directives.push({
        id: 'task-overload',
        type: 'WARNING',
        module: 'GENERAL',
        title: 'Cognitive Overload',
        description: `You have ${stats.todos_pending} pending tasks. Prioritize the top 3 and defer the rest.`,
        priority: 6,
        actionLabel: 'Organize Tasks',
        actionUrl: '/dashboard/productivity'
      })
  } else if (stats.todos_pending === 0 && !stats.upcoming_exam) {
      directives.push({
          id: 'zen-mode',
          type: 'SUGGESTION',
          module: 'GENERAL',
          title: 'All Systems Green',
          description: 'No pending tasks or immediate exams. Good time for a side project?',
          priority: 2,
          actionLabel: 'View Projects',
          actionUrl: '/dashboard/tech'
      })
  }

  // Sort by priority (descending)
  return directives.sort((a, b) => b.priority - a.priority)
}
