import { getSemester, getCourses } from '@/actions/academics'
import { CourseList } from '@/components/academics/course-list'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function SemesterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const semester = await getSemester(id)

  if (!semester) {
    notFound()
  }

  const courses = await getCourses(id)

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/dashboard/academics"
          className="p-2 hover:bg-white/5 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">{semester.name}</h1>
          <p className="text-muted-foreground">
            {semester.start_date} {semester.end_date ? ` - ${semester.end_date}` : ''}
          </p>
        </div>
      </div>

      <CourseList semesterId={id} courses={courses} />
    </div>
  )
}
