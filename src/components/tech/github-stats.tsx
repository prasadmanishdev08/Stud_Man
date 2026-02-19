'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Github, RefreshCw, GitFork, Star, Users } from 'lucide-react'
import { fetchGitHubStats } from '@/actions/tech'
import { GlassCard } from '@/components/ui/glass-card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function GithubStats({ initialStats }: { initialStats: any }) {
    const [username, setUsername] = useState(initialStats?.username || '')
    const [stats, setStats] = useState(initialStats)
    const [loading, setLoading] = useState(false)

    async function handleSync() {
        if (!username) return
        setLoading(true)
        const result = await fetchGitHubStats(username)
        if (result?.success) {
            setStats(result.data)
        }
        setLoading(false)
    }

    return (
        <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/10 rounded-lg text-white">
                        <Github className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white font-funky">GitHub Connect</h3>
                        <p className="text-sm text-muted-foreground">Sync your contributions</p>
                    </div>
                </div>
                {stats && (
                    <Button variant="ghost" size="sm" onClick={handleSync} disabled={loading} className="text-muted-foreground hover:text-white">
                         <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                         Sync
                    </Button>
                )}
            </div>

            {!stats ? (
                <div className="flex gap-2">
                    <Input 
                        placeholder="Enter GitHub Username" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)}
                        className="bg-white/5 border-white/10"
                    />
                    <Button onClick={handleSync} disabled={loading || !username} className="bg-electric-blue text-white">
                        {loading ? 'Connecting...' : 'Connect'}
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16 border-2 border-white/10">
                            <AvatarImage src={stats.avatar_url} />
                            <AvatarFallback>GH</AvatarFallback>
                        </Avatar>
                        <div>
                            <h4 className="text-lg font-bold text-white">@{stats.username}</h4>
                            <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                                <span className="flex items-center gap-1 hover:text-white transition-colors cursor-default">
                                    <Users className="w-3.5 h-3.5" /> {stats.followers_count} followers
                                </span>
                                <span className="flex items-center gap-1 hover:text-white transition-colors cursor-default">
                                    <GitFork className="w-3.5 h-3.5" /> {stats.repos_count} repos
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Contribution Graph Placeholder (Visual only) */}
                    <div className="space-y-2">
                         <div className="flex justify-between text-xs text-muted-foreground">
                             <span>Contributions (Last Year)</span>
                             <span className="text-electric-blue font-bold">{stats.contributions_last_year} commits</span>
                         </div>
                         <div className="h-24 w-full bg-black/40 rounded-lg border border-white/5 p-2 flex items-end gap-[2px]">
                            {Array.from({ length: 50 }).map((_, i) => (
                                <div 
                                    key={i} 
                                    className="flex-1 bg-electric-blue/20 hover:bg-electric-blue/60 transition-colors rounded-sm"
                                    style={{ height: `${Math.random() * 100}%`, opacity: Math.random() > 0.3 ? 1 : 0.2 }}
                                />
                            ))}
                         </div>
                    </div>

                    {/* Top Languages */}
                    {stats.top_languages && (
                        <div className="space-y-2">
                             <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Top Languages</span>
                             <div className="flex gap-2">
                                 {Object.entries((stats.top_languages as Record<string, number>)).map(([lang, pct]) => (
                                     <div key={lang} className="flex flex-col gap-1 flex-1">
                                         <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                             <div className="h-full bg-gradient-to-r from-electric-blue to-purple-500" style={{ width: `${pct}%` }} />
                                         </div>
                                         <div className="flex justify-between text-[10px] text-muted-foreground">
                                             <span>{lang}</span>
                                             <span>{pct}%</span>
                                         </div>
                                     </div>
                                 ))}
                             </div>
                        </div>
                    )}
                </div>
            )}
        </GlassCard>
    )
}
