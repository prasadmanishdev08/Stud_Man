'use client'

import { GlassCard } from '@/components/ui/glass-card'
import { Trophy } from 'lucide-react'
import { ShareButton } from './share-button'

export function AchievementCard({ achievement }: { achievement: any }) {
    const cardId = `achievement-${achievement.id}`

    return (
        <div className="relative group mb-4">
            {/* The element we will capture via html2canvas */}
            <div id={cardId} className="w-full rounded-2xl overflow-hidden p-1">
                <GlassCard className="p-6 border-purple-500/30 flex justify-between items-center bg-black">
                    <div className="flex gap-4 items-center">
                        <div className="p-4 bg-purple-500/20 rounded-xl">
                            <Trophy className="w-8 h-8 text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white font-funky tracking-wide">{achievement.title}</h3>
                            <p className="text-sm text-white/60 mb-2">{achievement.description}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400">{new Date(achievement.date || achievement.created_at).toLocaleDateString()}</p>
                        </div>
                    </div>
                </GlassCard>
            </div>
            
            {/* Action overlay (Not captured by html2canvas because it sits strictly outside the #cardId div) */}
            <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <ShareButton targetId={cardId} />
            </div>
        </div>
    )
}
