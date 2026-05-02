import { getSocials } from '@/actions/socials'
import { getUserPosts } from '@/actions/social'
import { getAchievements } from '@/actions/achievements'
import { SocialSpaceManager } from '@/components/socials/social-space-manager'
import { PostGrid } from '@/components/social-space/post-grid'
import { AchievementCard } from '@/components/social-space/achievement-card'
import { PostUploader } from '@/components/social-space/post-uploader'
import { AchievementCreator } from '@/components/social-space/achievement-creator'

export default async function SocialSpacePage() {
    const socials = await getSocials()
    const posts = await getUserPosts()
    const achievements = await getAchievements()

    return (
        <div className="flex-1 space-y-12 p-8 pt-6 min-h-screen">
            <SocialSpaceManager 
                initialSocials={socials} 
                posts={posts} 
                achievements={achievements} 
            />
        </div>
    )
}
