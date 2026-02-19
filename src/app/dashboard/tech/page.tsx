import { Suspense } from 'react'
import { getSkills, getProjects, getGitHubStats } from '@/actions/tech'
import { SkillsCard } from '@/components/tech/skills-card'
import { ProjectsCard } from '@/components/tech/projects-card'
import { GithubStats } from '@/components/tech/github-stats'
import { Skeleton } from '@/components/ui/skeleton'

export default async function TechPage() {
    const [skills, projects, githubStats] = await Promise.all([
        getSkills(),
        getProjects(),
        getGitHubStats()
    ])

    return (
        <div className="flex-1 space-y-8 p-8 pt-6">
            <div className="flex flex-col space-y-2">
                <h2 className="text-3xl font-bold tracking-tight font-funky bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">Tech Profile</h2>
                <p className="text-muted-foreground">
                    Manage your skills, portfolio, and developer identity.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-7">
                {/* Main Content: Projects & Skills */}
                <div className="md:col-span-5 space-y-8">
                     <SkillsCard skills={skills} />
                     <div className="border-t border-white/10" />
                     <ProjectsCard projects={projects} />
                </div>

                {/* Sidebar: GitHub & Stats */}
                <div className="md:col-span-2 space-y-6">
                    <GithubStats initialStats={githubStats} />
                    
                    {/* Placeholder for LeetCode/Certifications */}
                    <div className="p-6 rounded-xl border border-dashed border-white/10 bg-white/5 text-center space-y-2">
                        <div className="text-sm font-medium text-muted-foreground">Certifications</div>
                        <div className="text-xs text-gray-500">Coming soon</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
