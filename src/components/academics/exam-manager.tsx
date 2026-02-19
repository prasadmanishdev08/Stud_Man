'use client'

import { useState } from 'react'
import { Calendar, Plus, Trash2, AlertCircle } from 'lucide-react'
import { createExam, deleteExam } from '@/actions/academics'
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
import { Badge } from '@/components/ui/badge'

export function ExamManager({ course, exams }: { course: any, exams: any[] }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createExam(course.id, formData)
    // Optional: Keep dialog open or close it
    // setIsOpen(false) 
  }

  // Filter exams for this course if passed a big list, or assume pre-filtered
  const courseExams = exams.filter(e => e.course_id === course.id)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-6 text-xs gap-1 text-muted-foreground hover:text-white">
            <Calendar className="w-3 h-3" /> Exams
            {courseExams.length > 0 && <span className="bg-white/10 px-1 rounded text-[10px]">{courseExams.length}</span>}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#1A1A1A] border-white/10 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Exams for <span className="text-electric-blue">{course.name}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
            {/* List Existing Exams */}
            <div className="space-y-3">
                {courseExams.length === 0 ? (
                    <div className="text-center py-4 text-sm text-muted-foreground bg-white/5 rounded-lg border border-dashed border-white/10">
                        No exams scheduled yet.
                    </div>
                ) : (
                    courseExams.map((exam) => (
                        <div key={exam.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="flex flex-col items-center justify-center w-10 h-10 rounded bg-[#0A0A0A] border border-white/10 text-xs">
                                    <span className="font-bold text-white">{new Date(exam.date).getDate()}</span>
                                    <span className="text-[10px] text-muted-foreground uppercase">{new Date(exam.date).toLocaleString('default', { month: 'short' })}</span>
                                </div>
                                <div>
                                    <p className="font-medium text-sm text-white">{exam.name}</p>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        {new Date(exam.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        {new Date(exam.date) < new Date() && <Badge variant="destructive" className="h-4 px-1 text-[10px]">Passed</Badge>}
                                    </p>
                                </div>
                            </div>
                            <form action={deleteExam.bind(null, exam.id)}>
                                <Button size="icon" variant="ghost" className="h-7 w-7 text-muted-foreground hover:text-red-400">
                                    <Trash2 className="w-3 h-3" />
                                </Button>
                            </form>
                        </div>
                    ))
                )}
            </div>

            {/* Add New Exam Form */}
            <div className="pt-4 border-t border-white/10">
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-fresh-lime" /> Schedule New Exam
                </h4>
                <form action={handleSubmit} className="flex gap-2 items-end">
                    <div className="space-y-1 flex-1">
                        <Label htmlFor="ex-name" className="text-xs">Results/Event Name</Label>
                        <Input id="ex-name" name="name" placeholder="Mid Sem" required className="h-8 bg-white/5 border-white/10 text-xs" />
                    </div>
                    <div className="space-y-1 w-32">
                         <Label htmlFor="ex-date" className="text-xs">Date</Label>
                         <Input id="ex-date" name="date" type="datetime-local" required className="h-8 bg-white/5 border-white/10 text-xs" />
                    </div>
                    <Button type="submit" size="sm" className="h-8 bg-electric-blue hover:bg-electric-blue/90 text-white">
                        Add
                    </Button>
                </form>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
