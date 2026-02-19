'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { createSkill, deleteSkill } from '@/actions/tech'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Progress } from "@/components/ui/progress" // Assuming we might want this, but simple badge for now

export function SkillList({ skills }: { skills: any[] }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await createSkill(formData)
    setIsOpen(false)
  }

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, any[]>)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">My Skills</h3>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" /> Add Skill
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Skill</DialogTitle>
            </DialogHeader>
            <form action={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Skill Name</Label>
                <Input id="name" name="name" placeholder="React, Python, AWS..." required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                   <Select name="category" defaultValue="Frontend">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Frontend">Frontend</SelectItem>
                      <SelectItem value="Backend">Backend</SelectItem>
                      <SelectItem value="Mobile">Mobile</SelectItem>
                      <SelectItem value="Database">Database</SelectItem>
                      <SelectItem value="DevOps">DevOps</SelectItem>
                      <SelectItem value="Languages">Languages</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="proficiency">Proficiency (%)</Label>
                  <Input id="proficiency" name="proficiency" type="number" min="1" max="100" defaultValue="50" required />
                </div>
              </div>
              <Button type="submit" className="w-full">Add Skill</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <Card key={category}>
                <CardHeader className="pb-2">
                    <CardTitle className="text-base">{category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {categorySkills.map((skill) => (
                        <div key={skill.id} className="flex items-center justify-between">
                            <div className="flex flex-col gap-1 w-full mr-4">
                                <div className="flex justify-between text-sm">
                                    <span>{skill.name}</span>
                                    <span className="text-muted-foreground">{skill.proficiency}%</span>
                                </div>
                                {/* <Progress value={skill.proficiency} className="h-1.5" /> */} 
                                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: `${skill.proficiency}%` }} />
                                </div>
                            </div>
                            <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-6 w-6 text-muted-foreground hover:text-destructive shrink-0"
                                onClick={() => deleteSkill(skill.id)}
                            >
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        ))}
        {skills.length === 0 && (
             <div className="col-span-full text-center p-8 text-muted-foreground border border-dashed rounded-lg">
                No skills added yet. Showcase your talents!
            </div>
        )}
      </div>
    </div>
  )
}
