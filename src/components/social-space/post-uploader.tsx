'use client'

import { useState } from 'react'
import { submitPost } from '@/actions/social'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ImagePlus } from 'lucide-react'

export function PostUploader() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleUpload = async (formData: FormData) => {
        setLoading(true)
        setError(null)
        
        const res = await submitPost(formData)
        if (res.error) setError(res.error)
        
        setLoading(false)
        if (!res.error) {
            // Reset form
            const form = document.getElementById('post-form') as HTMLFormElement
            form?.reset()
        }
    }

    return (
        <form id="post-form" action={handleUpload} className="space-y-4 p-4 border border-white/5 rounded-2xl bg-white/[0.02]">
            {error && <p className="text-red-400 text-xs font-bold">{error}</p>}
            
            <div className="flex gap-4">
                <Input 
                    type="file" 
                    name="image" 
                    accept="image/*" 
                    required 
                    className="flex-1 bg-black/20 border-white/10"
                />
            </div>
            
            <div className="flex gap-4">
                <Input 
                    type="text" 
                    name="caption" 
                    placeholder="Write a caption..." 
                    className="flex-1 bg-black/20 border-white/10"
                />
                <Button disabled={loading} type="submit" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold">
                    <ImagePlus className="w-4 h-4 mr-2" />
                    {loading ? 'Uploading...' : 'Post'}
                </Button>
            </div>
        </form>
    )
}
