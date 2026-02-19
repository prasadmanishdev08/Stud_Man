'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { CheckCircle2, AlertCircle, Share2, Globe, Linkedin, Github } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

export function ConsistencyScore({ socials }: { socials: any[] }) {
    // Audit Logic
    const hasLinkedIn = socials.some(s => s.platform === 'LinkedIn')
    const hasGitHub = socials.some(s => s.platform === 'GitHub')
    const hasPortfolio = socials.some(s => s.platform === 'Portfolio')
    const hasTwitter = socials.some(s => s.platform === 'Twitter')

    let score = 0
    if (hasLinkedIn) score += 30
    if (hasGitHub) score += 30
    if (hasPortfolio) score += 20
    if (hasTwitter) score += 10
    if (socials.length > 4) score += 10 // Bonus for broad presence

    score = Math.min(100, score)

    return (
        <GlassCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white font-funky">Consistency Score</h3>
                <span className={`text-2xl font-bold ${score >= 80 ? 'text-green-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {score}/100
                </span>
            </div>
            
            <Progress value={score} className="h-2 bg-white/10" indicatorClassName={score >= 80 ? 'bg-green-400' : score >= 50 ? 'bg-yellow-400' : 'bg-red-400'} />

            <div className="space-y-3 pt-2">
                <AuditItem label="LinkedIn Profile" connected={hasLinkedIn} icon={Linkedin} />
                <AuditItem label="GitHub Connected" connected={hasGitHub} icon={Github} />
                <AuditItem label="Portfolio Site" connected={hasPortfolio} icon={Globe} />
                <AuditItem label="X / Twitter" connected={hasTwitter} icon={Share2} />
            </div>

            {score < 100 && (
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 flex gap-3 items-start mt-4">
                    <AlertCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-200">
                        <p className="font-bold mb-1">Boost your presence</p>
                        <p className="text-xs opacity-80">Recruiters look for a Portfolio and active LinkedIn presence. Add them to increase your score.</p>
                    </div>
                </div>
            )}
        </GlassCard>
    )
}

function AuditItem({ label, connected, icon: Icon }: { label: string, connected: boolean, icon: any }) {
    return (
        <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
                <Icon className="w-4 h-4" />
                {label}
            </div>
            {connected ? (
                <CheckCircle2 className="w-4 h-4 text-green-400" />
            ) : (
                <span className="text-xs text-muted-foreground/50 italic">Missing</span>
            )}
        </div>
    )
}
