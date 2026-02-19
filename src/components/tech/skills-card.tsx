'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trash2, Code2, Database, Terminal, Smartphone, Layout, Wrench, Hash } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { addSkill, deleteSkill } from '@/actions/tech'
import { GlassCard } from '@/components/ui/glass-card'

const categories = {
  'Frontend': { icon: Layout, color: 'text-pink-400', bg: 'bg-pink-400/10' },
  'Backend': { icon: Terminal, color: 'text-green-400', bg: 'bg-green-400/10' },
  'Database': { icon: Database, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  'Mobile': { icon: Smartphone, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  'DevOps': { icon: Wrench, color: 'text-orange-400', bg: 'bg-orange-400/10' },
  'Languages': { icon: Code2, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  'Tools': { icon: Hash, color: 'text-gray-400', bg: 'bg-gray-400/10' },
  'Other': { icon: Hash, color: 'text-white', bg: 'bg-white/10' }
}

export function SkillsCard({ skills }: { skills: any[] }) {
  const [isOpen, setIsOpen] = useState(false)

  async function handleSubmit(formData: FormData) {
    await addSkill(formData)
    setIsOpen(false)
  }

  return (
    <div className="space-y-4">
        <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-funky text-white">Skills Matrix</h3>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10">
                        <Plus className="w-4 h-4 mr-2" /> Add Skill
                    </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#1A1A1A] border-white/10 text-white">
                    <DialogHeader>
                        <DialogTitle>Add New Skill</DialogTitle>
                    </DialogHeader>
                    <form action={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                             <Label>Skill Name</Label>
                             <Input name="name" placeholder="Reac.js, Python, etc." className="bg-white/5 border-white/10" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select name="category" required defaultValue="Frontend">
                                    <SelectTrigger className="bg-white/5 border-white/10">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                        {Object.keys(categories).map(cat => (
                                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Proficiency</Label>
                                <Select name="level" required defaultValue="Beginner">
                                    <SelectTrigger className="bg-white/5 border-white/10">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                        <SelectItem value="Beginner">Beginner</SelectItem>
                                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                                        <SelectItem value="Advanced">Advanced</SelectItem>
                                        <SelectItem value="Expert">Expert</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <Button type="submit" className="w-full bg-electric-blue text-white">Add to Matrix</Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(categories).map(([cat, config]) => {
                const catSkills = skills.filter(s => s.category === cat)
                if (catSkills.length === 0) return null
                const Icon = config.icon

                return (
                    <GlassCard key={cat} className="p-4 space-y-3">
                        <div className="flex items-center gap-2 mb-2">
                            <div className={`p-1.5 rounded-md ${config.bg} ${config.color}`}>
                                <Icon className="w-4 h-4" />
                            </div>
                            <span className="font-bold text-sm text-gray-200">{cat}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {catSkills.map(skill => (
                                <div key={skill.id} className="group flex items-center gap-2 bg-black/40 border border-white/5 rounded-full pl-3 pr-1 py-1 text-xs transition-all hover:border-white/20">
                                    <span className="text-gray-300">{skill.name}</span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                                        skill.level === 'Beginner' ? 'bg-blue-500/10 text-blue-400' :
                                        skill.level === 'Intermediate' ? 'bg-green-500/10 text-green-400' :
                                        skill.level === 'Advanced' ? 'bg-purple-500/10 text-purple-400' :
                                        'bg-red-500/10 text-red-400'
                                    }`}>
                                        {skill.level}
                                    </span>
                                    <form action={deleteSkill.bind(null, skill.id)}>
                                        <button className="p-1 hover:bg-white/10 rounded-full text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </form>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                )
            })}
             {skills.length === 0 && (
                <div className="col-span-full py-8 text-center text-muted-foreground border border-dashed border-white/10 rounded-xl bg-white/5">
                    Start adding your skills to build your matrix.
                </div>
            )}
        </div>
    </div>
  )
}
