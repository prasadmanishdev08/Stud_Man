import { getSemesters } from '@/actions/academics'
import { SemesterList } from '@/components/academics/semester-list'

export default async function AcademicsPage() {
  const semesters = await getSemesters()

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <SemesterList semesters={semesters} />
    </div>
  )
}
