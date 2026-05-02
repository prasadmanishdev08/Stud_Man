import { getCourse, getNotes } from '@/actions/academics'
import { ChevronLeft, FileText, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { GlassCard } from '@/components/ui/glass-card'
import { NoteUpload } from '@/components/academics/note-upload'

export default async function SubjectDetailPage({ params }: { params: Promise<{ id: string, courseId: string }> }) {
    const { id: semId, courseId } = await params
    const course = await getCourse(courseId)

    if (!course) {
        notFound()
    }

    const notes = await getNotes(courseId)

    return (
        <div className="flex-1 space-y-4 p-4 pt-6 md:p-8" suppressHydrationWarning>
            <div className="flex items-center gap-4 mb-6">
                <Link
                    href={`/dashboard/academics/${semId}`}
                    className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                    <ChevronLeft className="w-5 h-5 text-muted-foreground" suppressHydrationWarning />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">{course.name}</h1>
                    <p className="text-muted-foreground">{course.code} • {course.credits} Credits</p>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">Notes</h2>
                    <NoteUpload courseId={courseId} />
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {notes.map((note) => (
                        <GlassCard key={note.id} className="p-4 flex items-center justify-between group hover:border-electric-blue/30 transition-all">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-electric-blue/10 rounded-lg text-electric-blue">
                                    <FileText className="w-5 h-5" suppressHydrationWarning />
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="font-bold text-white text-sm leading-none mb-1 truncate">{note.title}</h3>
                                    <p className="text-xs text-muted-foreground truncate">{note.file_name}</p>
                                </div>
                            </div>
                            <a
                                href={note.file_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground hover:text-electric-blue transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" suppressHydrationWarning />
                            </a>
                        </GlassCard>
                    ))}

                    {notes.length === 0 && (
                        <div className="col-span-full text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-xl bg-white/5">
                            <FileText className="w-12 h-12 mx-auto mb-4 opacity-20" suppressHydrationWarning />
                            <p>No notes found. Upload one to start documenting.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
