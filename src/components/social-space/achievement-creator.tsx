'use client'

import { useState } from 'react'
import { addAchievement } from '@/actions/achievements'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus } from 'lucide-react'

export function AchievementCreator() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleCreate = async (formData: FormData) => {
        setLoading(true)
        setError(null)
        
        const res = await addAchievement(formData)
        if (res.error) setError(res.error)
        
        setLoading(false)
        if (!res.error) {
            const form = document.getElementById('achievement-form') as HTMLFormElement
            form?.reset()
        }
    }

    return (
        <form id="achievement-form" action={handleCreate} className="space-y-4 p-4 border border-white/5 rounded-2xl bg-white/[0.02]">
            {error && <p className="text-red-400 text-xs font-bold">{error}</p>}
            
            <div className="flex gap-4">
                <Input 
                    type="text" 
                    name="title" 
                    placeholder="E.g., Surpassed 500 Commits" 
                    required 
                    className="flex-1 bg-black/20 border-white/10"
                />
            </div>
            
            <div className="flex gap-4">
                <Input 
                    type="text" 
                    name="description" 
                    placeholder="Short description..." 
                    className="flex-1 bg-black/20 border-white/10"
                />
                <Button disabled={loading} type="submit" className="bg-purple-600 hover:bg-purple-500 text-white font-bold">
                    <Plus className="w-4 h-4 mr-2" />
                    {loading ? 'Forging...' : 'Forge'}
                </Button>
            </div>
        </form>
    )
}
