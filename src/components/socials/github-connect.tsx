'use client'

import { useState } from 'react'
import { Github, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function GitHubConnect() {
    const [isLoading, setIsLoading] = useState(false)

    const handleConnect = () => {
        setIsLoading(true)
        // Redirect to our backend auth endpoint
        // This will trigger the GitHub OAuth flow
        window.location.href = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/github/auth`
    }

    return (
        <Button
            onClick={handleConnect}
            disabled={isLoading}
            className="w-full bg-[#24292e] hover:bg-[#2b3137] text-white gap-2 h-12 text-base font-bold transition-all border border-white/10 group"
        >
            {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            )}
            {isLoading ? 'Connecting...' : 'Connect GitHub Account'}
        </Button>
    )
}
