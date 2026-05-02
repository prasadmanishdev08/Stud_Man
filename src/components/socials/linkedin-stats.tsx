'use client'

import { useEffect, useState } from 'react'
import { getLinkedInStats } from '@/actions/socials'
import { Linkedin, Users, Briefcase, ExternalLink, Globe, Loader2 } from 'lucide-react'

interface LinkedInProfile {
    name: string
    connectedAt: string
}

export function LinkedInStats({ url, username }: { url: string; username?: string | null }) {
    const [stats, setStats] = useState<LinkedInProfile | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchStats() {
            setLoading(true)
            const data = await getLinkedInStats()
            if (data) setStats(data)
            setLoading(false)
        }
        fetchStats()
    }, [url])

    if (loading) {
        return (
            <div className="mt-2 space-y-4 pt-4 border-t border-white/5 animate-pulse">
                <div className="h-24 bg-white/5 rounded-2xl border border-white/5" />
                <div className="grid grid-cols-2 gap-2">
                    <div className="h-10 bg-white/5 rounded-xl border border-white/5" />
                    <div className="h-10 bg-white/5 rounded-xl border border-white/5" />
                </div>
            </div>
        )
    }

    return (
        <div className="mt-2 space-y-4 pt-4 border-t border-white/5">
            {/* Professional Summary */}
            <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-electric-blue" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                            {stats ? 'Professional Identity' : 'LinkedIn Presence'}
                        </span>
                    </div>
                    {stats ? (
                        <span className="text-[10px] font-medium text-fresh-lime bg-fresh-lime/10 px-1.5 py-0.5 rounded-md">Connected</span>
                    ) : (
                        <span className="text-[10px] font-medium text-white/20 bg-white/5 px-1.5 py-0.5 rounded-md">Manual Link</span>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <p className="text-[13px] font-bold text-white truncate">
                        {stats?.name || username || 'LinkedIn User'}
                    </p>
                    <p className="text-[10px] text-white/40 leading-relaxed font-medium mt-0.5">
                        {stats
                            ? `Professional network is active since ${new Date(stats.connectedAt).toLocaleDateString()}.`
                            : 'Manually linked profile. Connect via OAuth for real-time updates.'}
                    </p>
                    <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-widest text-white/20 mt-2 pt-2 border-t border-white/5">
                        <span>{stats ? 'Daily Sync Active' : 'Static Profile'}</span>
                        <span>{stats ? 'Verified' : 'Unverified'}</span>
                    </div>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Users className="w-3 h-3 text-purple-400" />
                        <span className="text-[10px] text-white/40 font-bold uppercase">Network</span>
                    </div>
                    <span className="text-xs font-bold text-white">{stats ? 'Active' : 'Private'}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Globe className="w-3 h-3 text-fresh-lime" />
                        <span className="text-[10px] text-white/40 font-bold uppercase">Visibility</span>
                    </div>
                    <span className="text-xs font-bold text-white">Public</span>
                </div>
            </div>
        </div>
    )
}
