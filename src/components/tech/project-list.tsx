'use client'

import { useState } from 'react'
import { Plus, Trash2, Github, ExternalLink } from 'lucide-react'
import { createProject, deleteProject } from '@/actions/tech'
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
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card'

export function ProjectList({ projects }: { projects: any[] }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createProject(formData)
    setIsOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">My Projects</h3>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" /> Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Project</DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input id="title" name="title" placeholder="StudMan - Student AI" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" placeholder="A comprehensive platform for..." />
              </div>
               <div className="space-y-2">
                <Label htmlFor="technologies">Technologies (comma separated)</Label>
                <Input id="technologies" name="technologies" placeholder="React, Supabase, Tailwind" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="repo_url">GitHub URL</Label>
                  <Input id="repo_url" name="repo_url" placeholder="https://github.com/..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="demo_url">Demo URL</Label>
                  <Input id="demo_url" name="demo_url" placeholder="https://..." />
                </div>
              </div>
              <Button type="submit" className="w-full">Add Project</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription className="mt-2 line-clamp-2">{project.description}</CardDescription>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => deleteProject(project.id)}
                 >
                    <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies?.map((tech: string, i: number) => (
                        <Badge key={i} variant="secondary" className="text-xs">{tech}</Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex gap-2">
                {project.repo_url && (
                    <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={project.repo_url} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" /> Code
                        </a>
                    </Button>
                )}
                 {project.demo_url && (
                    <Button size="sm" asChild className="flex-1">
                        <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" /> Demo
                        </a>
                    </Button>
                )}
            </CardFooter>
          </Card>
        ))}
         {projects.length === 0 && (
             <div className="col-span-full text-center p-8 text-muted-foreground border border-dashed rounded-lg">
                No projects found. Add one to build your portfolio!
            </div>
        )}
      </div>
    </div>
  )
}
