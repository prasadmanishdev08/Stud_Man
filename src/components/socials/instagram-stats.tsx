'use client'

import { PostGrid } from '@/components/social-space/post-grid'
import { AchievementCard } from '@/components/social-space/achievement-card'
import { PostUploader } from '@/components/social-space/post-uploader'
import { AchievementCreator } from '@/components/social-space/achievement-creator'

export function InstagramStats({ posts, achievements }: { posts: any[], achievements: any[] }) {
    return (
        <div className="space-y-8 mt-2">
            {/* Visual Portfolio */}
            <div className="space-y-4">
                <PostUploader />
                <PostGrid posts={posts} />
            </div>

            {/* Achievements */}
            <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex items-center justify-between">
                    <h3 className="text-xs uppercase tracking-widest font-black text-pink-500">Vault</h3>
                </div>
                <AchievementCreator />
                <div className="space-y-3">
                    {achievements.length === 0 && (
                        <p className="text-muted-foreground text-[10px] uppercase tracking-widest font-bold text-center py-4 bg-white/[0.02] rounded-xl border border-dashed border-white/10">No achievements</p>
                    )}
                    {achievements.map((a: any) => (
                        <AchievementCard key={a.id} achievement={a} />
                    ))}
                </div>
            </div>
        </div>
    )
}
