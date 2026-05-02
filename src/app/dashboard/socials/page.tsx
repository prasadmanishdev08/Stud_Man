import { getSocials } from '@/actions/socials'
import { SocialLinkManager } from '@/components/socials/social-link-manager'

export default async function SocialsPage() {
  const socials = await getSocials()

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <SocialLinkManager initialSocials={socials} />
    </div>
  )
}
