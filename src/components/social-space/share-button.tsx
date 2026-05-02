'use client'

import { useState } from 'react'
import html2canvas from 'html2canvas'
import { Instagram } from 'lucide-react'

export function ShareButton({ targetId }: { targetId: string }) {
    const [loading, setLoading] = useState(false)

    const handleShare = async () => {
        setLoading(true)
        try {
            const element = document.getElementById(targetId)
            if (!element) return

            // Temporarily style for capture
            const originalBorder = element.style.border
            element.style.border = '2px solid #a855f7' // Purple glow for Instagram
            
            const canvas = await html2canvas(element, { 
                backgroundColor: '#000000',
                scale: 2 // High Resolution
            })
            
            element.style.border = originalBorder

            const image = canvas.toDataURL('image/png')
            
            // Trigger automatic download
            const link = document.createElement('a')
            link.href = image
            link.download = `tech-vault-achievement-${Date.now()}.png`
            link.click()

            // Open Instagram allowing user to drag-and-drop the downloaded graphic
            window.open('https://instagram.com', '_blank')
        } catch (err) {
            console.error(err)
        }
        setLoading(false)
    }

    return (
        <button 
            onClick={handleShare}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white rounded-lg font-bold transition-all text-xs shadow-[0_0_15px_rgba(219,39,119,0.5)]"
        >
            <Instagram className="w-4 h-4" />
            {loading ? '...' : 'Share'}
        </button>
    )
}
