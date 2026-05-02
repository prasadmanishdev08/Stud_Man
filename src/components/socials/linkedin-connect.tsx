'use client'

import { useState } from 'react'
import { Linkedin, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function LinkedInConnect() {
    const [isLoading, setIsLoading] = useState(false)

    const handleConnect = () => {
        setIsLoading(true)
        // Redirect to our backend auth endpoint for LinkedIn
        window.location.href = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/linkedin`
    }

    return (
        <Button
            onClick={handleConnect}
            disabled={isLoading}
            className="w-full bg-[#0077b5] hover:bg-[#006097] text-white gap-2 h-12 text-base font-bold transition-all border border-white/10 group"
        >
            {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            )}
            {isLoading ? 'Connecting...' : 'Connect LinkedIn Account'}
        </Button>
    )
}
