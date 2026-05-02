'use client'

import { useState } from 'react'
import { Plus, Upload, Loader2, FileText } from 'lucide-react'
import { createNote } from '@/actions/academics'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'

export function NoteUpload({ courseId }: { courseId: string }) {
    const [isOpen, setIsOpen] = useState(false)
    const [isUploading, setIsUploading] = useState(false)
    const [file, setFile] = useState<File | null>(null)
    const [error, setError] = useState<string | null>(null)

    async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!file) {
            setError("Please select a file to upload.")
            return
        }

        setIsUploading(true)
        setError(null)
        const supabase = createClient()

        // Capture form values BEFORE any async operations
        const form = e.currentTarget
        const titleValue = (form.elements.namedItem('title') as HTMLInputElement).value

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error("Authentication required")

            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
            const filePath = `${user.id}/${fileName}`

            // 1. Upload file to Supabase Storage
            const { data: storageData, error: storageError } = await supabase.storage
                .from('notes')
                .upload(filePath, file)

            if (storageError) throw storageError

            // 2. Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('notes')
                .getPublicUrl(filePath)

            // 3. Save metadata to Database
            const formData = new FormData()
            formData.append('title', titleValue || file.name)
            formData.append('file_url', publicUrl)
            formData.append('file_name', file.name)
            formData.append('file_type', file.type)
            formData.append('file_size', file.size.toString())

            const result = await createNote(courseId, formData)

            if (result.error) throw new Error(result.error)

            setIsOpen(false)
            setFile(null)
        } catch (err: any) {
            console.error('Upload error:', err)
            setError(err.message || "An unexpected error occurred.")
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size="sm" className="bg-electric-blue text-white hover:bg-electric-blue/90">
                    <Plus className="mr-2 h-4 w-4" suppressHydrationWarning /> Upload Note
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1A1A1A] border-white/10 text-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Upload Subject Note</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleUpload} className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Note Title (Optional)</Label>
                        <Input id="title" name="title" placeholder="Summary of Lecture 1" className="bg-white/5 border-white/10" />
                    </div>

                    <div
                        className={`border-2 border-dashed rounded-xl p-8 transition-colors text-center ${file ? 'border-fresh-lime/50 bg-fresh-lime/5' : 'border-white/10 hover:border-white/20 bg-white/5'
                            }`}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                        />
                        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-2">
                            {file ? (
                                <>
                                    <FileText className="w-10 h-10 text-fresh-lime" />
                                    <span className="text-sm font-medium text-white max-w-[200px] truncate">{file.name}</span>
                                    <span className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                                </>
                            ) : (
                                <>
                                    <Upload className="w-10 h-10 text-muted-foreground" />
                                    <span className="text-sm font-medium text-white">Click to select a file</span>
                                    <span className="text-xs text-muted-foreground">PDF, TXT, Images up to 50MB</span>
                                </>
                            )}
                        </label>
                    </div>

                    {error && <p className="text-red-400 text-xs">{error}</p>}

                    <Button
                        type="submit"
                        className="w-full bg-electric-blue text-white"
                        disabled={!file || isUploading}
                    >
                        {isUploading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            'Upload to Subject'
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}
