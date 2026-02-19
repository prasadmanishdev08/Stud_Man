import { getSocials } from '@/actions/socials'
import { SocialList } from '@/components/socials/social-list'
import { ConsistencyScore } from '@/components/socials/consistency-score'

export default async function SocialsPage() {
  const socials = await getSocials()

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
        <div className="flex flex-col space-y-2">
            <h2 className="text-3xl font-bold tracking-tight font-funky text-white">Digital Presence</h2>
            <p className="text-muted-foreground">
                Manage your public links and portfolio visibility.
            </p>
        </div>

        <div className="grid gap-6 md:grid-cols-7">
            <div className="md:col-span-5">
                 <SocialList initialSocials={socials} />
            </div>
            <div className="md:col-span-2">
                 <ConsistencyScore socials={socials} />
            </div>
        </div>
    </div>
  )
}
