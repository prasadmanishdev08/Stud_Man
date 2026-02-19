import { GlassCard } from '@/components/ui/glass-card'
import { Mail } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#020202]">
        {/* Ambient Glow */}
        <div className="fixed top-1/2 left-1/2 w-[600px] h-[600px] bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

        <GlassCard className="max-w-md w-full p-8 text-center space-y-6" variant="glow">
            <div className="w-20 h-20 bg-electric-blue/10 rounded-full flex items-center justify-center mx-auto text-electric-blue border border-electric-blue/20">
                <Mail className="w-10 h-10" />
            </div>
            
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white">Check your email</h1>
                <p className="text-muted-foreground">
                    We've sent a verification link to your inbox. <br/>
                    Please click the link to activate your account.
                </p>
            </div>

            <div className="pt-4 space-y-4">
                <p className="text-xs text-muted-foreground">
                    Didn't receive an email? Check your spam folder or try signing in again to resend.
                </p>
                <Button asChild variant="ghost" className="text-white hover:text-electric-blue">
                    <Link href="/login">Back to Login</Link>
                </Button>
            </div>
        </GlassCard>
    </div>
  )
}
