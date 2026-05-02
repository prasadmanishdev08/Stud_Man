'use client'

import { useEffect, useState } from 'react'
import { getGitHubStats, getGitHubContributions } from '@/actions/socials'
import { Users, Box, ExternalLink, Calendar, Flame } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GitHubProfile {
    name: string | null
    bio: string | null
    publicRepos: number
    publicGists: number
    followers: number
    following: number
    avatarUrl: string
}

interface ContributionDay {
    date: string
    count: number
}

export function GitHubStats({ username }: { username: string }) {
    const [stats, setStats] = useState<GitHubProfile | null>(null)
    const [contributions, setContributions] = useState<ContributionDay[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            setLoading(true)
            const [profileData, contribData] = await Promise.all([
                getGitHubStats(username),
                getGitHubContributions(username)
            ])
            if (profileData) setStats(profileData)
            if (contribData) setContributions(contribData)
            setLoading(false)
        }
        fetchData()
    }, [username])

    if (loading) {
        return (
            <div className="mt-3 space-y-4 animate-pulse">
                <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-white/5" />
                    <div className="space-y-2 flex-1">
                        <div className="h-4 bg-white/5 rounded w-1/3" />
                        <div className="h-3 bg-white/5 rounded w-2/3" />
                    </div>
                </div>
                <div className="h-24 bg-white/5 rounded-xl border border-white/5" />
            </div>
        )
    }

    if (!stats) return null

    // Calculate Streak
    const totalContributions = contributions.reduce((acc, day) => acc + day.count, 0)
    const activeDays = contributions.filter(day => day.count > 0).length

    return (
        <div className="mt-2 space-y-4 pt-4 border-t border-white/5">
            {/* Monthly Activity Streak Bar */}
            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Flame className="w-3.5 h-3.5 text-orange-500" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">Monthly Activity</span>
                    </div>
                    <span className="text-[10px] font-medium text-white/30">{totalContributions} commits</span>
                </div>

                {/* The "Green Dots" Streak Bar */}
                <div className="flex gap-1.5 h-3.5 items-center">
                    {contributions.length > 0 ? (
                        contributions.map((day, i) => (
                            <div
                                key={day.date}
                                title={`${day.date}: ${day.count} contributions`}
                                className={cn(
                                    "flex-1 h-full rounded-[2px] transition-all hover:scale-125 cursor-pointer",
                                    day.count === 0 ? "bg-white/5" :
                                        day.count < 3 ? "bg-green-900/40" :
                                            day.count < 6 ? "bg-green-700/60" :
                                                "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]"
                                )}
                            />
                        ))
                    ) : (
                        // Placeholder dots if no data
                        Array.from({ length: 28 }).map((_, i) => (
                            <div key={i} className="flex-1 h-full rounded-[2px] bg-white/5" />
                        ))
                    )}
                </div>

                <div className="flex justify-between text-[8px] font-bold uppercase tracking-tighter text-white/20">
                    <span>30 days ago</span>
                    <span className="text-white/40">{activeDays} active days</span>
                    <span>Today</span>
                </div>
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Box className="w-3 h-3 text-purple-400" />
                        <span className="text-[10px] text-white/40 font-bold uppercase">Repos</span>
                    </div>
                    <span className="text-xs font-bold text-white">{stats.publicRepos}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Users className="w-3 h-3 text-fresh-lime" />
                        <span className="text-[10px] text-white/40 font-bold uppercase">Followers</span>
                    </div>
                    <span className="text-xs font-bold text-white">{stats.followers}</span>
                </div>
            </div>
        </div>
    )
}
