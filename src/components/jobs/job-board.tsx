'use client'

import { useState } from 'react'
import { Plus, MoreHorizontal, ExternalLink, MapPin, DollarSign, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { createApplication, updateApplicationStatus, deleteApplication } from '@/actions/jobs'
import { GlassCard } from '@/components/ui/glass-card'

const statuses = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected']

const statusColors: Record<string, string> = {
  'Wishlist': 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  'Applied': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Interview': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Offer': 'bg-green-500/10 text-green-400 border-green-500/20',
  'Rejected': 'bg-red-500/10 text-red-400 border-red-500/20',
}

export interface Application {
    id: string
    user_id: string
    company_name: string
    job_title: string
    status: string
    job_url?: string | null
    salary_range?: string | null
    location?: string | null
    applied_date?: string | null
    created_at: string
}

export function JobBoard({ initialApplications }: { initialApplications: Application[] }) {
    const [isOpen, setIsOpen] = useState(false)

    async function handleSubmit(formData: FormData) {
        await createApplication(formData)
        setIsOpen(false)
    }

    return (
        <div className="flex-1 overflow-x-auto h-full flex flex-col">
             <div className="flex justify-end mb-4">

                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                         <Button className="bg-electric-blue text-white hover:bg-electric-blue/90">
                            <Plus className="w-4 h-4 mr-2" /> Track Job
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#1A1A1A] border-white/10 text-white sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Track New Application</DialogTitle>
                        </DialogHeader>
                        <form action={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label>Company Name</Label>
                                <Input name="company_name" placeholder="Google, Startup Inc." className="bg-white/5 border-white/10" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Job Title</Label>
                                <Input name="job_title" placeholder="Software Engineer" className="bg-white/5 border-white/10" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <Select name="status" defaultValue="Wishlist">
                                        <SelectTrigger className="bg-white/5 border-white/10">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                            {statuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Location</Label>
                                    <Input name="location" placeholder="Remote, NYC" className="bg-white/5 border-white/10" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Salary Range (Optional)</Label>
                                <Input name="salary_range" placeholder="$80k - $120k" className="bg-white/5 border-white/10" />
                            </div>
                             <div className="space-y-2">
                                <Label>Job URL</Label>
                                <Input name="job_url" placeholder="https://..." className="bg-white/5 border-white/10" />
                            </div>
                            <Button type="submit" className="w-full bg-electric-blue text-white">Add to Board</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="flex gap-4 min-w-[1200px] pb-4">
                {statuses.map(status => {
                    const apps = initialApplications.filter(a => a.status === status)
                    return (
                        <div key={status} className="flex-1 min-w-[280px] flex flex-col gap-3">
                             <div className={`flex items-center justify-between px-3 py-2 rounded-lg border ${statusColors[status]} bg-opacity-5`}>
                                 <span className="font-bold text-sm">{status}</span>
                                 <Badge variant="secondary" className="bg-black/20 text-inherit border-none">{apps.length}</Badge>
                             </div>

                             <div className="flex-1 flex flex-col gap-3">
                                 {apps.map(app => (
                                     <GlassCard key={app.id} className="p-4 group hover:border-white/20 transition-colors">
                                         <div className="flex justify-between items-start mb-2">
                                             <h4 className="font-bold text-white line-clamp-1">{app.company_name}</h4>
                                             <DropdownMenu>
                                                 <DropdownMenuTrigger asChild>
                                                     <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 text-muted-foreground hover:text-white">
                                                         <MoreHorizontal className="w-4 h-4" />
                                                     </Button>
                                                 </DropdownMenuTrigger>
                                                 <DropdownMenuContent align="end" className="bg-[#1A1A1A] border-white/10 text-white">
                                                     <DropdownMenuItem onClick={() => deleteApplication(app.id)} className="text-red-400 focus:text-red-400 focus:bg-red-500/10">Delete</DropdownMenuItem>
                                                     {statuses.map(s => (
                                                         s !== app.status && (
                                                             <DropdownMenuItem key={s} onClick={() => updateApplicationStatus(app.id, s)}>
                                                                 Move to {s}
                                                             </DropdownMenuItem>
                                                         )
                                                     ))}
                                                 </DropdownMenuContent>
                                             </DropdownMenu>
                                         </div>
                                         <div className="text-sm font-medium text-gray-300 mb-3">{app.job_title}</div>
                                         
                                         <div className="space-y-1.5 text-xs text-muted-foreground">
                                             {app.location && (
                                                 <div className="flex items-center gap-1.5">
                                                     <MapPin className="w-3 h-3" /> {app.location}
                                                 </div>
                                             )}
                                             {app.salary_range && (
                                                 <div className="flex items-center gap-1.5">
                                                     <DollarSign className="w-3 h-3" /> {app.salary_range}
                                                 </div>
                                             )}
                                             <div className="flex items-center gap-1.5">
                                                 <Calendar className="w-3 h-3" /> {new Date(app.created_at).toLocaleDateString()}
                                             </div>
                                         </div>

                                         {app.job_url && (
                                             <div className="mt-3 pt-3 border-t border-white/5">
                                                 <a href={app.job_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-electric-blue hover:underline">
                                                     View Job <ExternalLink className="w-3 h-3" />
                                                 </a>
                                             </div>
                                         )}
                                     </GlassCard>
                                 ))}
                                 {apps.length === 0 && (
                                     <div className="h-24 rounded-lg border border-dashed border-white/5 flex items-center justify-center text-xs text-muted-foreground/50">
                                         Empty
                                     </div>
                                 )}
                             </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
