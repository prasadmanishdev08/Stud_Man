import { getGlobalState } from '@/lib/aggregator'
import { generateDirectives } from '@/lib/logic/rules'
import { GlassCard } from '@/components/ui/glass-card'
import { Bell, Briefcase, Calendar, CheckCircle2, Trophy, ArrowUpRight, Flame, Target, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'
import { PageTransition } from '@/components/page-transition'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { getTodos } from '@/actions/productivity'
import { QuickTodo } from '@/components/dashboard/quick-todo'

export default async function DashboardPage() {
  const state = await getGlobalState()
  const { user, profile, context, stats } = state
  const directives = generateDirectives(state)
  const initialTodos = await getTodos()
  const topDirective = (directives[0] as any) || { type: 'INFO', module: 'GENERAL', title: 'Welcome', description: 'Explore your dashboard.' }

  const activeJobs = stats.applications
  const totalSkills = stats.skills_count
  const hustleHeat = stats.hustle_heat
  const flames = stats.flames

  return (
    <PageTransition className="flex flex-1 flex-col gap-4 p-4 pt-0">

      {/* Top Status Bar */}
      <div className="flex justify-end gap-3 mb-2">
        <GlassCard className="flex items-center gap-3 px-4 py-2 border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <Flame className="w-4 h-4 text-orange-500 animate-pulse" suppressHydrationWarning />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">Hustle_heat</p>
            <p className="text-xl font-bold text-white leading-none font-funky">{hustleHeat}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3 px-4 py-2 border-fresh-lime/20 shadow-[0_0_20px_rgba(163,230,53,0.1)]">
          <div className="p-2 bg-fresh-lime/10 rounded-lg">
            <Zap className="w-4 h-4 text-fresh-lime" suppressHydrationWarning />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">Flames</p>
            <p className="text-xl font-bold text-fresh-lime leading-none font-funky">{flames}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3 px-4 py-2 border-electric-blue/20">
          <div className="p-2 bg-electric-blue/10 rounded-lg">
            <Trophy className="w-4 h-4 text-electric-blue" suppressHydrationWarning />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">Rank</p>
            <p className="text-sm font-bold text-white leading-none">Emerging Pro</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid auto-rows-min gap-4 md:grid-cols-12">

        {/* Key Metrics Grid (Confined to Left) */}
        <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Active Applications */}
          <Link href="/dashboard/jobs" className="block group">
            <GlassCard className="p-6 h-full hover:border-electric-blue/50 transition-all hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-electric-blue/20 rounded-xl text-electric-blue">
                  <Briefcase className="w-6 h-6" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-electric-blue transition-colors" suppressHydrationWarning />
              </div>
              <div>
                <p className="text-4xl font-bold text-white font-funky">{activeJobs}</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Applications</p>
              </div>
            </GlassCard>
          </Link>

          {/* Skills Verified */}
          <Link href="/dashboard/tech" className="block group">
            <GlassCard className="p-6 h-full hover:border-fresh-lime/50 transition-all hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-fresh-lime/20 rounded-xl text-fresh-lime">
                  <CheckCircle2 className="w-6 h-6" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-fresh-lime transition-colors" suppressHydrationWarning />
              </div>
              <div>
                <p className="text-4xl font-bold text-white font-funky">{totalSkills}</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Verified Skills</p>
              </div>
            </GlassCard>
          </Link>

          {/* Resume Strength / Profile Power */}
          <Link href="/dashboard/resume" className="block group">
            <GlassCard className="p-6 h-full hover:border-purple-500/50 transition-all hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400">
                  <TrendingUp className="w-6 h-6" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-400 transition-colors" suppressHydrationWarning />
              </div>
              <div>
                <p className="text-4xl font-bold text-white font-funky">82%</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Profile Power</p>
              </div>
            </GlassCard>
          </Link>

          {/* Task Completion Circular Progress */}
          <Link href="/dashboard/tasks" className="block group">
            <GlassCard className="p-6 h-full hover:border-pink-500/50 transition-all hover:scale-[1.01] active:scale-[0.99] flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-pink-500/20 rounded-xl text-pink-400">
                  <CheckCircle2 className="w-6 h-6" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-pink-400 transition-colors" suppressHydrationWarning />
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" suppressHydrationWarning>
                    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" suppressHydrationWarning />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="transparent"
                      strokeDasharray="175.9"
                      strokeDashoffset={175.9 - (175.9 * (stats.todos_total > 0 ? (stats.todos_total - stats.todos_pending) / stats.todos_total : 0))}
                      className="text-pink-500"
                      strokeLinecap="round"
                      suppressHydrationWarning
                    />
                  </svg>
                  <span className="absolute text-xs font-bold text-white">
                    {stats.todos_total > 0 ? Math.round(((stats.todos_total - stats.todos_pending) / stats.todos_total) * 100) : 0}%
                  </span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white font-funky">
                    {stats.todos_total - stats.todos_pending}/{stats.todos_total}
                  </p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Tasks Done</p>
                </div>
              </div>
            </GlassCard>
          </Link>
        </div>

        {/* Quick Todo List (Right Side) */}
        <QuickTodo initialTodos={initialTodos} />
      </div>
    </PageTransition>
  )
}
