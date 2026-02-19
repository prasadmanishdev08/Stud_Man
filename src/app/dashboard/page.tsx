import { getGlobalState } from '@/lib/aggregator'
import { generateDirectives } from '@/lib/logic/rules'
import { GlassCard } from '@/components/ui/glass-card'
import { Bell, BookOpen, Briefcase, Calendar, CheckCircle2, Trophy, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { PageTransition } from '@/components/page-transition'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const state = await getGlobalState()
  const { user, profile, context, stats } = state
  const directives = generateDirectives(state)
  const topDirective = directives[0] || { type: 'INFO', module: 'GENERAL', title: 'Welcome', description: 'Explore your dashboard.' }

  // Mock Schedule
  const schedule = [
    { time: '09:00 AM', course: 'Data Structures', room: 'B-101' },
    { time: '11:00 AM', course: 'Web Development', room: 'Lab 2' },
    { time: '02:00 PM', course: 'Algorithms', room: 'A-204' },
  ]
  
  // Mock credit count if not calculated
  const totalCredits = 15 
  const currentSemester = { name: `Semester ${context?.semester || 1}` }
  const activeJobs = stats.applications
  const totalSkills = 8 // Placeholder until we fetch real skills count from tech profile module

  return (
    <PageTransition className="flex flex-1 flex-col gap-4 p-4 pt-0">
      {/* Hero Section */}
      <GlassCard className="relative overflow-hidden p-8" variant="glow">
        <div className="relative z-10 flex flex-col justify-center h-full">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-2">
                Hello, {profile?.full_name?.split(' ')[0] || 'Scholar'}
            </h1>
            
            {/* AI Directive Display */}
            <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm max-w-2xl">
                <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                        topDirective.type === 'BLOCKER' ? 'bg-red-500/20 text-red-400' :
                        topDirective.type === 'WARNING' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-electric-blue/20 text-electric-blue'
                    }`}>
                        {topDirective.type}
                    </span>
                    <span className="text-xs text-muted-foreground uppercase">{topDirective.module}</span>
                </div>
                <p className="text-lg font-bold text-white mb-1">
                    {topDirective.title}
                </p>
                <p className="text-muted-foreground text-sm">
                    {topDirective.description}
                </p>
                {topDirective.actionUrl && (
                    <Button asChild size="sm" variant="secondary" className="mt-3 bg-white/10 hover:bg-white/20 text-white border-0 h-8 text-xs">
                        <Link href={topDirective.actionUrl}>{topDirective.actionLabel || 'Take Action'} <ArrowUpRight className="ml-2 w-3 h-3" /></Link>
                    </Button>
                )}
            </div>
        </div>
      </GlassCard>

      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        
        {/* GPA / Hero Card (Large - 8 cols) */}
        <GlassCard className="md:col-span-2 p-8 flex flex-col justify-between min-h-[250px]" variant="glow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-muted-foreground mb-1">Current Standing</p>
              <h3 className="text-3xl font-bold text-white max-w-md">You're making great progress this semester!</h3>
            </div>
            <div className="p-3 bg-white/5 rounded-full">
              <Trophy className="w-6 h-6 text-fresh-lime" />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div>
               <p className="text-sm text-muted-foreground">GPA</p>
               <p className="text-4xl font-bold text-electric-blue">3.8</p>
            </div>
             <div>
               <p className="text-sm text-muted-foreground">Total Credits</p>
               <p className="text-4xl font-bold text-white">{totalCredits}</p>
            </div>
             <div>
               <p className="text-sm text-muted-foreground">Semester</p>
               <p className="text-2xl font-bold text-white truncate">{currentSemester ? currentSemester.name : 'None'}</p>
            </div>
          </div>
        </GlassCard>

        {/* Attendance / Progress (Small - 4 cols) */}
        <GlassCard className="md:col-span-4 p-6 flex flex-col items-center justify-center relative">
          <h3 className="text-lg font-medium text-white mb-4 absolute top-6 left-6">Attendance</h3>
          
          {/* Circular Progress Mock */}
          <div className="relative w-40 h-40 flex items-center justify-center">
             <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="66" className="text-fresh-lime" strokeLinecap="round" />
             </svg>
             <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-bold text-white">85%</span>
                <span className="text-xs text-muted-foreground">Present</span>
             </div>
          </div>
        </GlassCard>

        {/* Weekly Schedule (Tall - 4 cols) */}
        <GlassCard className="md:col-span-4 row-span-2 p-6">
           <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-white">Today's Schedule</h3>
            <Calendar className="w-5 h-5 text-electric-blue" />
          </div>
          <div className="space-y-6 relative before:absolute before:left-[7px] before:top-2 before:h-full before:w-[2px] before:bg-white/10">
            {schedule.map((item, i) => (
                <div key={i} className="flex gap-4 relative">
                    <div className="w-4 h-4 rounded-full bg-electric-blue border-4 border-black shrink-0 z-10" />
                    <div>
                        <p className="text-white font-medium">{item.course}</p>
                        <p className="text-sm text-muted-foreground">{item.time} • {item.room}</p>
                    </div>
                </div>
            ))}
             <div className="flex gap-4 relative opacity-50">
                    <div className="w-4 h-4 rounded-full bg-white/20 border-4 border-black shrink-0 z-10" />
                    <div>
                        <p className="text-white font-medium">Free Time</p>
                        <p className="text-sm text-muted-foreground">Rest of day</p>
                    </div>
                </div>
          </div>
        </GlassCard>

        {/* Quick Lists (Jobs & Skills) - 8 cols */}
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Active Jobs */}
            <Link href="/dashboard/jobs" className="block group">
                <GlassCard className="p-6 h-full hover:border-electric-blue/50 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-electric-blue/20 rounded-lg text-electric-blue">
                             <Briefcase className="w-5 h-5" />
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-electric-blue transition-colors" />
                    </div>
                    <div className="mt-8">
                        <p className="text-3xl font-bold text-white">{activeJobs}</p>
                        <p className="text-muted-foreground">Active Applications</p>
                    </div>
                </GlassCard>
            </Link>

             {/* Skills */}
             <Link href="/dashboard/tech" className="block group">
                <GlassCard className="p-6 h-full hover:border-fresh-lime/50 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-fresh-lime/20 rounded-lg text-fresh-lime">
                             <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-fresh-lime transition-colors" />
                    </div>
                    <div className="mt-8">
                         <p className="text-3xl font-bold text-white">{totalSkills}</p>
                         <p className="text-muted-foreground">Skills Verified</p>
                    </div>
                </GlassCard>
            </Link>
        </div>

        {/* Notifications Mock (8 cols) */}
        <GlassCard className="md:col-span-8 p-6 flex items-center justify-between">
           <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-full">
                    <Bell className="w-5 h-5 text-white" />
                </div>
                <div>
                    <p className="text-white font-medium">System Notification</p>
                    <p className="text-xs text-muted-foreground">Platform update scheduled for tonight.</p>
                </div>
           </div>
           <button className="text-sm text-electric-blue hover:text-white transition-colors">Dismiss</button>
        </GlassCard>

      </div>
    </PageTransition>
  )
}
