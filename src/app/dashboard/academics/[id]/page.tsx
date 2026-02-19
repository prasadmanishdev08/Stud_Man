import { getCourses, getExamsForSemester } from '@/actions/academics'
import { CourseList } from '@/components/academics/course-list'
import { GlassCard } from '@/components/ui/glass-card'
import { ArrowLeft, CalendarRange } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

export default async function SemesterPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  
  // Fetch semester details manually since we didn't export a getSemesterById action yet
  const { data: semester } = await supabase
    .from('semesters')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!semester) {
      return notFound()
  }

  const [courses, exams] = await Promise.all([
      getCourses(params.id),
      getExamsForSemester(params.id)
  ])

  return (
    <div className="flex-1 space-y-6 p-6 md:p-8">
      
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link href="/dashboard/academics" className="flex items-center text-sm text-muted-foreground hover:text-white transition-colors w-fit">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Semesters
        </Link>
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-3xl font-bold font-funky text-white">{semester.name}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mt-1">
                    <CalendarRange className="w-4 h-4" />
                    <span className="text-sm">{semester.start_date || 'No Date'} — {semester.end_date || 'Ongoing'}</span>
                </div>
            </div>
            {/* GPA Calculation can go here later */}
             <GlassCard className="px-4 py-2 flex flex-col items-center">
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Credits</span>
                <span className="text-2xl font-bold text-white">{courses.reduce((acc: number, c: any) => acc + c.credits, 0)}</span>
            </GlassCard>
        </div>
      </div>

      <CourseList semesterId={params.id} courses={courses} exams={exams} />
    </div>
  )
}
