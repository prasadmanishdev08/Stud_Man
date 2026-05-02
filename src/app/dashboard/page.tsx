import { getGlobalState, getRankTitle } from '@/lib/aggregator'
import { generateDirectives } from '@/lib/logic/rules'
import { GlassCard } from '@/components/ui/glass-card'
import { Briefcase, CheckCircle2, Trophy, ArrowUpRight, Flame, TrendingUp, Zap, Code2, Github } from 'lucide-react'
import Link from 'next/link'
import { PageTransition } from '@/components/page-transition'

export default async function DashboardPage() {
  const state = await getGlobalState()
  const { stats } = state
  const hustleHeat = stats.hustle_heat
  const flames = stats.flames
  const activeJobs = stats.applications
  const totalSkills = stats.skills_count

  return (
    <PageTransition className="flex flex-1 flex-col gap-4 p-4 pt-0">

      {/* Top Status Bar */}
      <div className="flex justify-end gap-2 mb-4">
        <GlassCard className="flex items-center gap-3 px-5 py-1.5 min-w-[130px] border-orange-500/20 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes fire-rage {
              0%   { transform: scale(1, 1) rotate(-1deg); opacity: 0.9; filter: drop-shadow(0 0 5px #ea580c) drop-shadow(0 0 10px #f97316); }
              20%  { transform: scale(0.95, 1.1) rotate(2deg); opacity: 1; filter: drop-shadow(0 0 10px #f97316) drop-shadow(0 0 20px #eab308); }
              40%  { transform: scale(1.05, 0.95) rotate(-1deg); opacity: 0.8; filter: drop-shadow(0 0 8px #ea580c) drop-shadow(0 0 15px #ef4444); }
              60%  { transform: scale(0.9, 1.15) rotate(3deg); opacity: 1; filter: drop-shadow(0 0 12px #f97316); }
              80%  { transform: scale(1.05, 0.9) rotate(-2deg); opacity: 0.9; filter: drop-shadow(0 0 15px #ea580c) drop-shadow(0 0 15px #f97316); }
              100% { transform: scale(0.95, 1.05) rotate(1deg); opacity: 1; filter: drop-shadow(0 0 8px #ea580c) drop-shadow(0 0 12px #eab308); }
            }
            .animate-burn { animation: fire-rage 0.15s infinite alternate ease-in-out; transform-origin: bottom center; }
            
            @keyframes surge {
              0% { opacity: 1; transform: scale(1) skewX(-5deg); filter: drop-shadow(0 0 10px rgba(163,230,53,0.8)); }
              25% { opacity: 0.7; transform: scale(1.15) skewX(8deg); filter: drop-shadow(0 0 25px rgba(163,230,53,1)); }
              50% { opacity: 1; transform: scale(0.9) skewX(-8deg); filter: drop-shadow(0 0 5px rgba(163,230,53,0.5)); }
              75% { opacity: 0.8; transform: scale(1.2) skewX(5deg); filter: drop-shadow(0 0 30px rgba(163,230,53,1)); }
              100% { opacity: 1; transform: scale(1.05) skewX(0deg); filter: drop-shadow(0 0 15px rgba(163,230,53,0.9)); }
            }
            .animate-zap { animation: surge 0.4s infinite ease-in-out; }

            @keyframes triumph {
              0% { transform: rotate(0deg) scale(1); filter: drop-shadow(0 0 10px rgba(68,162,218,0.8)); }
              25% { transform: rotate(-15deg) scale(1.1); filter: drop-shadow(0 0 20px rgba(68,162,218,1)); }
              50% { transform: rotate(15deg) scale(0.95); filter: drop-shadow(0 0 5px rgba(68,162,218,0.6)); }
              75% { transform: rotate(-8deg) scale(1.15); filter: drop-shadow(0 0 25px rgba(68,162,218,1)); }
              100% { transform: rotate(0deg) scale(1.05); filter: drop-shadow(0 0 15px rgba(68,162,218,0.9)); }
            }
            .animate-float { animation: triumph 0.8s infinite ease-in-out; }
          `}} />
          <Flame className="w-5 h-5 text-orange-500 animate-burn -ml-1 transition-all" suppressHydrationWarning />
          <div className="flex-1">
            <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest leading-tight mb-0.5">Hustle_heat</p>
            <p className="text-lg font-bold text-white leading-none font-funky">{hustleHeat}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3 px-5 py-1.5 min-w-[130px] border-fresh-lime/20 shadow-[0_0_20px_rgba(163,230,53,0.1)]">
          <Zap className="w-4 h-4 text-fresh-lime -ml-1 transition-all animate-zap" suppressHydrationWarning />
          <div className="flex-1">
            <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest leading-tight mb-0.5">Flames</p>
            <p className="text-lg font-bold text-fresh-lime leading-none font-funky">{flames}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3 px-5 py-1.5 min-w-[130px] border-electric-blue/20">
          <Trophy className="w-4 h-4 text-electric-blue -ml-1 transition-all animate-float" suppressHydrationWarning />
          <div className="flex-1">
            <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest leading-tight mb-0.5">Rank</p>
            <p className="text-xs font-bold text-white leading-none">{getRankTitle(stats.profile_power)}</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid auto-rows-min gap-4 md:grid-cols-12">

        {/* Key Metrics Grid (Left) */}
        <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Active Applications */}
          <Link href="/dashboard/jobs" className="block group">
            <GlassCard className="p-4 h-full hover:border-electric-blue/50 transition-all hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex justify-between items-start mb-3">
                <div className="p-2.5 bg-electric-blue/20 rounded-xl text-electric-blue">
                  <Briefcase className="w-5 h-5" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-electric-blue transition-colors" suppressHydrationWarning />
              </div>
              <div>
                <p className="text-3xl font-bold text-white font-funky">{activeJobs}</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Applications</p>
              </div>
            </GlassCard>
          </Link>

          {/* Skills Verified */}
          <Link href="/dashboard/tech" className="block group">
            <GlassCard className="p-4 h-full hover:border-fresh-lime/50 transition-all hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex justify-between items-start mb-3">
                <div className="p-2.5 bg-fresh-lime/20 rounded-xl text-fresh-lime">
                  <CheckCircle2 className="w-5 h-5" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-fresh-lime transition-colors" suppressHydrationWarning />
              </div>
              <div>
                <p className="text-3xl font-bold text-white font-funky">{totalSkills}</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">SkillSink</p>
              </div>
            </GlassCard>
          </Link>

          {/* Resume Strength / Profile Power */}
          <Link href="/dashboard/resume" className="block group">
            <GlassCard className="p-4 h-full hover:border-purple-500/50 transition-all hover:scale-[1.01] active:scale-[0.99]">
              <div className="flex justify-between items-start mb-3">
                <div className="p-2.5 bg-purple-500/20 rounded-xl text-purple-400">
                  <TrendingUp className="w-5 h-5" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-400 transition-colors" suppressHydrationWarning />
              </div>
              <div>
                <p className="text-3xl font-bold text-white font-funky">{stats.profile_power}%</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Profile Power</p>
              </div>
            </GlassCard>
          </Link>

          {/* Task Completion Circular Progress (Tasks Done) */}
          <Link href="/dashboard/tasks" className="block group">
            <GlassCard className="p-4 h-full hover:border-pink-500/50 transition-all hover:scale-[1.01] active:scale-[0.99] flex flex-col justify-between">
              <div className="flex justify-between items-start mb-2">
                <div className="p-2.5 bg-pink-500/20 rounded-xl text-pink-400">
                  <CheckCircle2 className="w-5 h-5" suppressHydrationWarning />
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
                  <p className="text-xl font-bold text-white font-funky">
                    {stats.todos_total - stats.todos_pending}/{stats.todos_total}
                  </p>
                  <p className="text-xs font-bold text-white/70 uppercase tracking-widest mt-0.5">Tasks Done</p>
                </div>
              </div>
            </GlassCard>
          </Link>

          </div>

        {/* DSA solver card & empty space (Right Side) */}
        <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/dashboard/dsa" className="block group">
            <GlassCard className="p-4 h-full hover:border-cyan-500/50 transition-all hover:scale-[1.01] active:scale-[0.99] flex flex-col justify-between">
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <div className="p-2.5 bg-cyan-500/20 rounded-xl text-cyan-400">
                  <Code2 className="w-5 h-5" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-cyan-400 transition-colors" suppressHydrationWarning />
              </div>
              
              {/* Middle: Full Month Calendar Heatmap */}
              <div className="flex-1 flex items-center justify-center py-6">
                <div className="grid grid-cols-7 gap-1.5 md:gap-2 opacity-70 group-hover:opacity-100 transition-all duration-300 w-full max-w-[220px]">
                     {[0, 1, 0, 2, 0, 1, 3, 4, 1, 0, 0, 2, 1, 3, 0, 4, 2, 1, 0, 0, 2, 3, 1, 0, 4, 0, 1, 0, 2, 3, 1].map((val, i) => (
                       <div key={i} className={`aspect-square rounded-[3px] ${val === 0 ? 'bg-white/5' : val === 1 ? 'bg-cyan-500/30' : val === 2 ? 'bg-cyan-500/60' : val === 3 ? 'bg-cyan-500/80' : 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]'}`} />
                     ))}
                </div>
              </div>

              {/* Footer: Stats */}
              <div>
                <p className="text-3xl font-bold text-white font-funky">{stats.dsa_solved}</p>
                <p className="text-xs font-bold text-white/70 uppercase tracking-widest mt-1">DSA Solved This Month</p>
              </div>
            </GlassCard>
          </Link>
          
          {/* GitHub Commits */}
          <Link href="/dashboard/github" className="block group">
            <GlassCard className="p-4 h-full hover:border-emerald-500/50 transition-all hover:scale-[1.01] active:scale-[0.99] flex flex-col justify-between">
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <div className="p-2.5 bg-emerald-500/20 rounded-xl text-emerald-400">
                  <Github className="w-5 h-5" suppressHydrationWarning />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-emerald-400 transition-colors" suppressHydrationWarning />
              </div>
              
              {/* Middle: Full Month Calendar Heatmap */}
              <div className="flex-1 flex items-center justify-center py-6">
                <div className="grid grid-cols-7 gap-1.5 md:gap-2 opacity-70 group-hover:opacity-100 transition-all duration-300 w-full max-w-[220px]">
                     {[0, 1, 0, 3, 2, 4, 1, 0, 0, 2, 1, 3, 0, 4, 2, 1, 0, 1, 0, 2, 0, 1, 3, 4, 1, 0, 0, 2, 3, 1, 0].map((val, i) => (
                       <div key={`git-${i}`} className={`aspect-square rounded-[3px] ${val === 0 ? 'bg-white/5' : val === 1 ? 'bg-emerald-500/30' : val === 2 ? 'bg-emerald-500/60' : val === 3 ? 'bg-emerald-500/80' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'}`} />
                     ))}
                </div>
              </div>

              {/* Footer: Stats */}
              <div>
                <p className="text-3xl font-bold text-white font-funky">{stats.github_commits}</p>
                <p className="text-xs font-bold text-white/70 uppercase tracking-widest mt-1">Commits This Month</p>
              </div>
            </GlassCard>
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
