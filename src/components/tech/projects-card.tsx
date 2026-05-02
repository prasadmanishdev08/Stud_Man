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
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <h3 className="text-2xl font-bold font-funky text-white">Project Portfolio</h3>
                    <p className="text-sm text-muted-foreground mt-1">Showcase your best work and side projects.</p>
                </div>
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                         <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white shadow-[0_0_15px_rgba(68,162,218,0.3)] transition-all">
                            <Plus className="w-4 h-4 mr-2" suppressHydrationWarning /> New Project
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#1A1A1A] border-white/10 text-white sm:max-w-lg shadow-2xl shadow-electric-blue/10 backdrop-blur-3xl">
                        <DialogHeader>
                            <DialogTitle className="text-xl">Add to Portfolio</DialogTitle>
                        </DialogHeader>
                        <form action={handleSubmit} className="space-y-6 pt-4">
                            <div className="space-y-2">
                                <Label className="text-slate-300">Project Name</Label>
                                <Input name="name" placeholder="AI Chatbot, E-commerce, etc." className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" required />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-slate-300">Description</Label>
                                <Textarea name="description" placeholder="A brief overview of what this project does..." className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50 resize-none h-24" required />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-slate-300">Tech Stack (comma separated)</Label>
                                <Input name="tech_stack" placeholder="React, Node.js, Postgres" className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-slate-300">GitHub URL</Label>
                                    <Input name="github_url" placeholder="https://github.com/..." className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-slate-300">Live Demo URL</Label>
                                    <Input name="live_url" placeholder="https://myapp.vercel.app" className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" />
                                </div>
                            </div>
                            <Button type="submit" className="w-full bg-gradient-to-r from-electric-blue to-purple-500 text-white font-bold tracking-wide border-0 pt-1">
                                Save Project
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map(project => (
                    <GlassCard 
                        key={project.id} 
                        className="p-0 overflow-hidden flex flex-col group h-full transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(68,162,218,0.2)] hover:border-electric-blue/50 bg-black/40 backdrop-blur-xl"
                    >
                        {/* Fake Browser Header */}
                        <div className="h-8 bg-black/50 border-b border-white/5 flex items-center px-3 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-500/20" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-500/20" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80 border border-green-500/20" />
                            </div>
                            <div className="mx-auto w-32 h-4 bg-white/5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap overflow-hidden text-ellipsis px-2">
                                <span className="text-[8px] text-muted-foreground uppercase tracking-widest">{project.title || project.name}</span>
                            </div>
                        </div>
                        
                        <div className="p-6 flex-1 flex flex-col relative overflow-hidden">
                            {/* Decorative background flare */}
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-electric-blue/10 blur-3xl rounded-full pointer-events-none group-hover:bg-electric-blue/20 transition-colors duration-500" />
                            
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-electric-blue/20 rounded-xl border border-white/5 text-indigo-400 w-fit group-hover:text-electric-blue transition-colors">
                                    <Box className="w-6 h-6" suppressHydrationWarning />
                                </div>
                                <form action={deleteProject.bind(null, project.id)}>
                                    <button className="p-2 rounded-full text-muted-foreground hover:bg-red-500/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                                        <Trash2 className="w-4 h-4" suppressHydrationWarning />
                                    </button>
                                </form>
                            </div>

                            <h4 className="font-bold text-xl text-white mb-2 relative z-10">{project.title || project.name}</h4>
                            <p className="text-sm text-gray-400 leading-relaxed line-clamp-3 mb-6 flex-1 relative z-10">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                                {(project.technologies || project.tech_stack || []).map((tech: string, i: number) => (
                                    <span key={i} className="text-xs font-semibold text-electric-blue/80 bg-electric-blue/10 px-2.5 py-1 rounded-md border border-electric-blue/20">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-3 mt-auto pt-4 border-t border-white/10 relative z-10">
                                {(project.repo_url || project.github_url) && (
                                    <a href={project.repo_url || project.github_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                        <Button variant="outline" className="w-full h-10 border-white/10 bg-black/40 hover:bg-white/10 text-white gap-2 transition-all group-hover:border-white/20">
                                            <Github className="w-4 h-4" suppressHydrationWarning /> Code
                                        </Button>
                                    </a>
                                )}
                                {(project.demo_url || project.live_url) && (
                                    <a href={project.demo_url || project.live_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                                        <Button className="w-full h-10 bg-electric-blue hover:bg-electric-blue/80 text-white gap-2 shadow-[0_0_15px_rgba(68,162,218,0.2)] transition-all">
                                            <ExternalLink className="w-4 h-4" suppressHydrationWarning /> Demo
                                        </Button>
                                    </a>
                                )}
                            </div>
                        </div>
                    </GlassCard>
                ))}
                 {projects.length === 0 && (
                    <div className="col-span-full py-16 text-center text-muted-foreground border-2 border-dashed border-white/10 rounded-2xl bg-white/5 flex flex-col items-center justify-center space-y-4">
                        <div className="p-4 bg-white/5 rounded-full">
                             <Box className="w-10 h-10 text-white/40" suppressHydrationWarning />
                        </div>
                        <div className="text-white/60 text-lg">No projects yet. Time to build something amazing!</div>
                    </div>
                )}
            </div>
        </div>
    )
}
