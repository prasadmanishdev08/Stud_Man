'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Trash2, Github, ExternalLink, Box } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { addProject, deleteProject } from '@/actions/tech'
import { GlassCard } from '@/components/ui/glass-card'

export function ProjectsCard({ projects }: { projects: any[] }) {
    const [isOpen, setIsOpen] = useState(false)

    async function handleSubmit(formData: FormData) {
      await addProject(formData)
      setIsOpen(false)
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-funky text-white">Project Portfolio</h3>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                         <Button size="sm" className="bg-electric-blue text-white hover:bg-electric-blue/90">
                            <Plus className="w-4 h-4 mr-2" /> New Project
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#1A1A1A] border-white/10 text-white sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Add to Portfolio</DialogTitle>
                        </DialogHeader>
                        <form action={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label>Project Name</Label>
                                <Input name="name" placeholder="AI Chatbot, E-commerce, etc." className="bg-white/5 border-white/10" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Description</Label>
                                <Textarea name="description" placeholder="A brief overview of what this project does..." className="bg-white/5 border-white/10" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Tech Stack (comma separated)</Label>
                                <Input name="tech_stack" placeholder="React, Node.js, Postgres" className="bg-white/5 border-white/10" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>GitHub URL</Label>
                                    <Input name="github_url" placeholder="https://github.com/..." className="bg-white/5 border-white/10" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Live Demo / Deployment</Label>
                                    <Input name="live_url" placeholder="https://myapp.vercel.app" className="bg-white/5 border-white/10" />
                                </div>
                            </div>
                            <Button type="submit" className="w-full bg-electric-blue text-white">Save Project</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map(project => (
                    <GlassCard key={project.id} className="p-0 overflow-hidden flex flex-col group h-full">
                        {/* Fake Browser Header */}
                        <div className="h-6 bg-white/5 border-b border-white/5 flex items-center px-2 gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-400/50" />
                            <div className="w-2 h-2 rounded-full bg-yellow-400/50" />
                            <div className="w-2 h-2 rounded-full bg-green-400/50" />
                        </div>
                        
                        <div className="p-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <div className="p-2 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg text-indigo-400 mb-3 w-fit">
                                    <Box className="w-6 h-6" />
                                </div>
                                <form action={deleteProject.bind(null, project.id)}>
                                    <button className="text-muted-foreground hover:text-red-400 transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>

                            <h4 className="font-bold text-lg text-white mb-1">{project.name}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {project.tech_stack?.map((tech: string, i: number) => (
                                    <span key={i} className="text-[10px] uppercase tracking-wider font-medium text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-2 mt-auto pt-4 border-t border-white/5">
                                {project.github_url && (
                                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                        <Button variant="outline" size="sm" className="w-full h-8 text-xs border-white/10 bg-white/5 hover:bg-white/10 text-white gap-2">
                                            <Github className="w-3.5 h-3.5" /> Code
                                        </Button>
                                    </a>
                                )}
                                {project.live_url && (
                                    <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                        <Button size="sm" className="w-full h-8 text-xs bg-electric-blue/80 hover:bg-electric-blue text-white gap-2">
                                            <ExternalLink className="w-3.5 h-3.5" /> Demo
                                        </Button>
                                    </a>
                                )}
                            </div>
                        </div>
                    </GlassCard>
                ))}
                 {projects.length === 0 && (
                    <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed border-white/10 rounded-xl bg-white/5">
                        <Box className="w-10 h-10 mx-auto mb-3 opacity-20" />
                        No projects yet. Showcase your work!
                    </div>
                )}
            </div>
        </div>
    )
}
