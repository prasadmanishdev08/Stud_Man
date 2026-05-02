import { Suspense } from 'react'
import { getSkills, getProjects, getGitHubStats } from '@/actions/tech'
import { SkillsCard } from '@/components/tech/skills-card'
import { ProjectsCard } from '@/components/tech/projects-card'
import { GithubStats } from '@/components/tech/github-stats'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Layers, FolderHeart, Github } from 'lucide-react'

export default async function TechPage() {
    const [skills, projects, githubStats] = await Promise.all([
        getSkills(),
        getProjects(),
        getGitHubStats()
    ])

    return (
        <div className="flex-1 space-y-8 p-4 md:p-8 pt-6 relative h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 via-transparent to-purple-500/5 pointer-events-none" />

            <div className="flex items-center space-x-4 mb-8 relative z-10">
                <div className="p-3 bg-electric-blue/10 rounded-xl relative group">
                    <div className="absolute inset-0 bg-electric-blue/20 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                    <Layers className="w-8 h-8 text-electric-blue relative z-10" suppressHydrationWarning />
                </div>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight font-funky bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">SkillSink</h2>
                    <p className="text-muted-foreground hidden sm:block">
                        Manage your skills, portfolio, and developer identity.
                    </p>
                </div>
            </div>

            <Tabs defaultValue="skills" className="space-y-6 relative z-10">
                <TabsList className="bg-background/60 backdrop-blur-md border border-white/10 p-1 rounded-xl glass-card flex flex-wrap h-auto w-full justify-start gap-2 max-w-fit">
                    <TabsTrigger value="skills" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
                        <Layers className="w-4 h-4 mr-2" suppressHydrationWarning />
                        Skills Matrix
                    </TabsTrigger>
                    <TabsTrigger value="projects" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
                        <FolderHeart className="w-4 h-4 mr-2" suppressHydrationWarning />
                        Project Portfolio
                    </TabsTrigger>
                    <TabsTrigger value="identity" className="data-[state=active]:bg-electric-blue/10 data-[state=active]:text-electric-blue rounded-lg transition-all duration-300">
                        <Github className="w-4 h-4 mr-2" suppressHydrationWarning />
                        Developer Identity
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="skills" className="outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <SkillsCard skills={skills} />
                </TabsContent>

                <TabsContent value="projects" className="outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <ProjectsCard projects={projects} />
                </TabsContent>

                <TabsContent value="identity" className="outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <GithubStats initialStats={githubStats} />
                        </div>
                        <div className="space-y-6">
                            {/* Target placeholder for next github integration */}
                            <div className="p-8 rounded-2xl border border-electric-blue/20 bg-electric-blue/5 text-center space-y-4 shadow-[0_0_15px_rgba(68,162,218,0.1)]">
                                <Github className="w-12 h-12 text-electric-blue/50 mx-auto" suppressHydrationWarning />
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2 font-funky">GitHub Sync</h3>
                                    <p className="text-sm text-muted-foreground">Coming next: Deep integration with your GitHub account to sync repositories and commit history.</p>
                                </div>
                            </div>
                            
                            <div className="p-6 rounded-xl border border-dashed border-white/10 bg-white/5 text-center space-y-2">
                                <div className="text-sm font-medium text-muted-foreground">Certifications</div>
                                <div className="text-xs text-gray-500">Feature locked</div>
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
