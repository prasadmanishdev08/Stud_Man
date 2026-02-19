import { getApplications } from '@/actions/jobs'
import { JobsContainer } from '@/components/jobs/jobs-container'

export default async function JobsPage() {
    const applications = await getApplications()

    return (
        <div className="flex-1 p-6 md:p-8 h-[calc(100vh-4rem)] flex flex-col">
            <JobsContainer initialApplications={applications} />
        </div>
    )
}
