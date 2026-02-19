import { PageTransition } from '@/components/page-transition'
import { GlassCard } from '@/components/ui/glass-card'
import { Mail, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function MailPage() {
  return (
    <PageTransition className="flex-1 p-6 md:p-8 flex items-center justify-center min-h-[80vh]">
        <GlassCard className="max-w-md w-full p-8 text-center space-y-6" variant="glow">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto text-electric-blue">
                <Mail className="w-10 h-10" />
            </div>
            
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white">Check Email</h1>
                <p className="text-muted-foreground">
                    We currently support a direct link to your Gmail. <br/>
                    In-app integration coming in Phase 3.
                </p>
            </div>

            <Button asChild className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white h-12 text-lg">
                <a href="https://mail.google.com" target="_blank" rel="noopener noreferrer">
                    Open Gmail <ExternalLink className="ml-2 w-4 h-4" />
                </a>
            </Button>
        </GlassCard>
    </PageTransition>
  )
}
