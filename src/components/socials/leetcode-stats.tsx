'use client'

import { useEffect, useState } from 'react'
import { getLeetCodeStats } from '@/actions/socials'
import { Target, CheckCircle2, Award, Zap } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

interface LeetCodeData {
    totalSolved: number
    easySolved: number
    mediumSolved: number
    hardSolved: number
    totalQuestions: number
    totalSubmissions: number
    acceptedSubmissions: number
}

export function LeetCodeStats({ username }: { username: string }) {
    const [stats, setStats] = useState<LeetCodeData | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchStats() {
            const data = await getLeetCodeStats(username)
            if (data) setStats(data as any)
            setLoading(false)
        }
        fetchStats()
    }, [username])

    if (loading) {
        return (
            <div className="mt-3 space-y-3 animate-pulse">
                <div className="h-3 bg-white/5 rounded w-full" />
                <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-8 bg-white/5 rounded" />
                    <div className="h-8 bg-white/5 rounded" />
                </div>
            </div>
        )
    }

    if (!stats) return null

    const solveRate = Math.round((stats.totalSolved / stats.totalQuestions) * 100)
    const acceptanceRate = stats.totalSubmissions > 0
        ? ((stats.acceptedSubmissions / stats.totalSubmissions) * 100).toFixed(1)
        : "0"

    return (
        <div className="mt-2 space-y-4 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between px-0.5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white/40">
                    <Target className="w-3.5 h-3.5 text-electric-blue" />
                    <span>Solved Problems</span>
                </div>
                <span className="text-[10px] font-bold text-white/80">{stats.totalSolved} / {stats.totalQuestions}</span>
            </div>

            <Progress value={solveRate} className="h-1 bg-white/5" />

            <div className="grid grid-cols-3 gap-1.5">
                <div className="py-2 rounded-md bg-white/[0.02] border border-white/5 text-center">
                    <p className="text-[9px] text-fresh-lime font-bold uppercase tracking-tighter opacity-70">Easy</p>
                    <p className="text-sm font-bold text-white">{stats.easySolved}</p>
                </div>
                <div className="py-2 rounded-md bg-white/[0.02] border border-white/5 text-center">
                    <p className="text-[9px] text-yellow-400 font-bold uppercase tracking-tighter opacity-70">Med</p>
                    <p className="text-sm font-bold text-white">{stats.mediumSolved}</p>
                </div>
                <div className="py-2 rounded-md bg-white/[0.02] border border-white/5 text-center">
                    <p className="text-[9px] text-red-500 font-bold uppercase tracking-tighter opacity-70">Hard</p>
                    <p className="text-sm font-bold text-white">{stats.hardSolved}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
                <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5 flex items-center justify-between px-3">
                    <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider">Submissions</span>
                    <span className="text-xs font-bold text-purple-400">{stats.totalSubmissions}</span>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.01] border border-white/5 flex items-center justify-between px-3">
                    <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider">Acceptance</span>
                    <span className="text-xs font-bold text-fresh-lime">{acceptanceRate}%</span>
                </div>
            </div>
        </div>
    )
}
