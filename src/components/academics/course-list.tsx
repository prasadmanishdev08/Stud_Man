'use client'

import { useState } from 'react'
import { Plus, Trash2, Book, GraduationCap, Clock } from 'lucide-react'
import { createCourse, deleteCourse } from '@/actions/academics'
import { ExamManager } from '@/components/academics/exam-manager'
import { Badge } from '@/components/ui/badge'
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { GlassCard } from '@/components/ui/glass-card'
import Link from 'next/link'

export function CourseList({ semesterId, courses, exams = [] }: { semesterId: string, courses: any[], exams?: any[] }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createCourse(semesterId, formData)
    setIsOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Courses</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-electric-blue text-white hover:bg-electric-blue/90">
              <Plus className="mr-2 h-4 w-4" /> Add Course
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1A1A1A] border-white/10 text-white">
            <DialogHeader>
              <DialogTitle>Add Course</DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Course Name</Label>
                <Input id="name" name="name" placeholder="Data Structures" required className="bg-white/5 border-white/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="code">Course Code</Label>
                    <Input id="code" name="code" placeholder="CS101" required className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="credits">Credits</Label>
                    <Input id="credits" name="credits" type="number" min="1" max="10" defaultValue="3" required className="bg-white/5 border-white/10" />
                </div>
              </div>
             
              <div className="space-y-2">
                 <Label htmlFor="status">Status</Label>
                 <Select name="status" defaultValue="Enrolled">
                    <SelectTrigger className="bg-white/5 border-white/10">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                        <SelectItem value="Enrolled">Enrolled</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Dropped">Dropped</SelectItem>
                    </SelectContent>
                 </Select>
              </div>

              <Button type="submit" className="w-full bg-electric-blue text-white">Add Course</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
           <GlassCard key={course.id} className="p-5 flex flex-col justify-between group hover:border-electric-blue/30 transition-all">
                <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                         <div className="p-2 bg-electric-blue/10 rounded-lg text-electric-blue h-fit">
                             <Book className="w-5 h-5" />
                         </div>
                         <div>
                            <h3 className="font-bold text-white text-lg leading-none mb-1">{course.name}</h3>
                            <p className="text-sm text-muted-foreground">{course.code} • {course.credits} Credits</p>
                         </div>
                    </div>
                    {/* @ts-ignore */}
                    <form action={deleteCourse.bind(null, course.id)}>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                             <Trash2 className="w-4 h-4" />
                        </Button>
                    </form>
                </div>
                
                <div className="mt-6 flex items-center justify-between text-sm">
                    <div className={`px-2 py-0.5 rounded text-xs font-medium ${
                        course.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 
                        course.status === 'Dropped' ? 'bg-red-500/20 text-red-400' : 
                        'bg-blue-500/20 text-blue-400'
                    }`}>
                        {course.status}
                    </div>
                    <ExamManager course={course} exams={exams} />
                </div>
           </GlassCard>
        ))}


         {courses.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-xl bg-white/5">
                <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No courses added. Start building your curriculum.</p>
            </div>
        )}
      </div>
    </div>
  )
}
