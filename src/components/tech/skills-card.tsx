'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, Trash2, Code2, Database, Terminal, Smartphone, Layout, Wrench, Hash, Cpu } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { addSkill, deleteSkill, updateSkill } from '@/actions/tech'
import { GlassCard } from '@/components/ui/glass-card'
import { Pencil, Check, X } from 'lucide-react'

const categories = {
  'Frontend': { icon: Layout, color: 'text-pink-400', bg: 'bg-pink-400/10', border: 'border-pink-500/30' },
  'Backend': { icon: Terminal, color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-500/30' },
  'Database': { icon: Database, color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-500/30' },
  'Mobile': { icon: Smartphone, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-500/30' },
  'DevOps': { icon: Wrench, color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-500/30' },
  'Languages': { icon: Code2, color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-500/30' },
  'Tools': { icon: Hash, color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-500/30' },
  'Other': { icon: Cpu, color: 'text-white', bg: 'bg-white/10', border: 'border-white/30' }
}

export function SkillsCard({ skills }: { skills: any[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const availableCategories = Object.keys(categories).filter(cat => skills.some(s => s.category === cat))
  const [activeCategory, setActiveCategory] = useState<string>(availableCategories[0] || 'Frontend')
  const [formCategory, setFormCategory] = useState('Frontend')
  const [formProficiency, setFormProficiency] = useState(50)
  
  // Inline edit state
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null)
  const [editProficiency, setEditProficiency] = useState<number>(50)
  const [isUpdating, setIsUpdating] = useState(false)

  async function handleUpdate(skillId: string) {
      if (isUpdating) return
      setIsUpdating(true)
      const res = await updateSkill(skillId, editProficiency)
      if (res?.error) {
          alert("Failed to update: " + res.error)
      } else {
          setEditingSkillId(null)
      }
      setIsUpdating(false)
  }

  async function handleSubmit(formData: FormData) {
    formData.set('category', formCategory)
    formData.set('proficiency', formProficiency.toString())
    
    const categoryValue = formCategory
    const res = await addSkill(formData)
    if (res?.error) {
      alert("Error adding skill: " + res.error)
      return
    }
    setActiveCategory(categoryValue || 'Frontend')
    setIsOpen(false)
  }

  let displayCategory = activeCategory
  if (!availableCategories.includes(displayCategory) && availableCategories.length > 0) {
      displayCategory = availableCategories[0]
  }

  const activeSkills = skills.filter(s => s.category === displayCategory)
  const ActiveConfig = categories[displayCategory as keyof typeof categories] || categories['Frontend']
  const ActiveIcon = ActiveConfig.icon

  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
             <div className="flex flex-col">
                <h3 className="text-2xl font-bold font-funky text-white">Your Arsenal</h3>
                <p className="text-sm text-muted-foreground mt-1">Categorized view of your technical capabilities.</p>
             </div>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white shadow-[0_0_15px_rgba(68,162,218,0.3)] transition-all">
                        <Plus className="w-4 h-4 mr-2" suppressHydrationWarning /> Add Skill
                    </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#1A1A1A] border-white/10 text-white shadow-2xl shadow-electric-blue/10 backdrop-blur-3xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl">Add New Skill</DialogTitle>
                    </DialogHeader>
                    <form action={handleSubmit} className="space-y-6 pt-4">
                        <div className="space-y-2">
                             <Label className="text-slate-300">Skill Name</Label>
                             <Input name="name" placeholder="React.js, Python, AWS, etc." className="bg-background/50 border-white/10 focus-visible:ring-electric-blue/50" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4 items-end">
                            <div className="space-y-2">
                                <Label className="text-slate-300">Category</Label>
                                <Select name="category" required value={formCategory} onValueChange={setFormCategory}>
                                    <SelectTrigger className="bg-background/50 border-white/10">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-slate-950/95 border-white/10 text-white backdrop-blur-xl">
                                        {Object.keys(categories).map(cat => (
                                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-3 pb-1.5">
                                <div className="flex justify-between items-center text-xs">
                                     <Label className="text-slate-300">Proficiency</Label>
                                     <span className="text-electric-blue font-bold">{formProficiency}%</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="1" 
                                    max="100" 
                                    value={formProficiency} 
                                    onChange={(e) => setFormProficiency(parseInt(e.target.value))}
                                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-electric-blue" 
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full bg-gradient-to-r from-electric-blue to-purple-500 text-white font-bold tracking-wide border-0 pt-1">
                            Deploy to Arsenal
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>

        {skills.length === 0 ? (
            <div className="py-16 text-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5 flex flex-col items-center justify-center space-y-4">
                <div className="p-4 bg-white/5 rounded-full">
                    <Code2 className="w-8 h-8 text-white/40" suppressHydrationWarning />
                </div>
                <div className="text-white/60">Your arsenal is currently empty. Start adding technologies!</div>
            </div>
        ) : (
            <div className="flex flex-col md:flex-row gap-6">
                
                {/* Category Sidebar */}
                <div className="w-full md:w-64 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
                    {availableCategories.map(cat => {
                        const config = categories[cat as keyof typeof categories]
                        const Icon = config.icon
                        const isActive = displayCategory === cat
                        
                        return (
                            <button 
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 whitespace-nowrap md:whitespace-normal border text-left
                                    ${isActive 
                                        ? `bg-white/10 border-white/20 shadow-lg` 
                                        : 'bg-transparent border-transparent hover:bg-white/5 text-muted-foreground'}`}
                            >
                                <div className={`p-1.5 rounded-lg ${config.bg} ${config.color} ${isActive ? 'scale-110' : 'opacity-70'} transition-transform`}>
                                    <Icon className="w-4 h-4" suppressHydrationWarning />
                                </div>
                                <span className={`font-semibold ${isActive ? 'text-white' : ''}`}>{cat}</span>
                                <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground">
                                    {skills.filter(s => s.category === cat).length}
                               </span>
                            </button>
                        )
                    })}
                </div>

                {/* Skills Display Area */}
                <div className="flex-1">
                    <GlassCard className={`p-6 border ${ActiveConfig.border} shadow-[0_0_30px_rgba(0,0,0,0.3)] inset-0 bg-black/40 backdrop-blur-2xl relative overflow-hidden min-h-[300px]`}>
                        {/* Decorative Background Glow based on Category Active Color */}
                        <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] ${ActiveConfig.bg} opacity-50 pointer-events-none transition-colors duration-700`} />
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
                                <ActiveIcon className={`w-8 h-8 ${ActiveConfig.color}`} suppressHydrationWarning />
                                <h4 className="text-2xl font-bold text-white">{activeCategory}</h4>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {activeSkills.map(skill => {
                                    const isEditing = editingSkillId === skill.id;

                                    return (
                                    <div key={skill.id} className="group flex items-center justify-between bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-white/20">
                                        <div className="flex flex-col gap-1.5 w-full">
                                            <div className="flex justify-between items-end w-full">
                                                <span className="font-bold text-gray-200">{skill.name}</span>
                                                <span className="text-[10px] font-bold text-muted-foreground">
                                                    {isEditing ? `${editProficiency}%` : `${skill.proficiency}%`}
                                                </span>
                                            </div>
                                            
                                            {isEditing ? (
                                                <input 
                                                    type="range" 
                                                    min="1" 
                                                    max="100" 
                                                    value={editProficiency} 
                                                    onChange={(e) => setEditProficiency(parseInt(e.target.value))}
                                                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-electric-blue" 
                                                />
                                            ) : (
                                                <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden border border-white/5 relative">
                                                    <div 
                                                        className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out"
                                                        style={{ 
                                                            width: `${skill.proficiency || 10}%`,
                                                            background: skill.proficiency > 80 ? 'linear-gradient(90deg, #A855F7, #EC4899)' :
                                                                    skill.proficiency > 50 ? 'linear-gradient(90deg, #3B82F6, #8B5CF6)' :
                                                                    'linear-gradient(90deg, #10B981, #3B82F6)'
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="flex items-center gap-1 ml-3 opacity-0 group-hover:opacity-100 transition-all">
                                            {isEditing ? (
                                                <>
                                                    <button onClick={() => setEditingSkillId(null)} className="p-1.5 rounded-full text-muted-foreground hover:bg-gray-500/20 hover:text-white transition-all" disabled={isUpdating}>
                                                        <X className="w-3.5 h-3.5" suppressHydrationWarning />
                                                    </button>
                                                    <button onClick={() => handleUpdate(skill.id)} className="p-1.5 rounded-full text-green-400 hover:bg-green-500/20 transition-all" disabled={isUpdating}>
                                                        <Check className="w-3.5 h-3.5" suppressHydrationWarning />
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button 
                                                        onClick={() => {
                                                            setEditingSkillId(skill.id)
                                                            setEditProficiency(skill.proficiency || 50)
                                                        }} 
                                                        className="p-1.5 rounded-full text-muted-foreground hover:bg-blue-500/20 hover:text-blue-400 transition-all"
                                                    >
                                                        <Pencil className="w-3.5 h-3.5" suppressHydrationWarning />
                                                    </button>
                                                    <form action={deleteSkill.bind(null, skill.id)}>
                                                        <button className="p-1.5 rounded-full text-muted-foreground hover:bg-red-500/20 hover:text-red-400 transition-all">
                                                            <Trash2 className="w-3.5 h-3.5" suppressHydrationWarning />
                                                        </button>
                                                    </form>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                )})}
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>
        )}
    </div>
  )
}
