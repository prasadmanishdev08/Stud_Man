'use client'

import { useState } from 'react'
import { Plus, Trash2, Globe, Share2, Linkedin, Twitter, Github, Instagram } from 'lucide-react'
import { createSocial, deleteSocial } from '@/actions/socials'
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
import { GlassCard } from '@/components/ui/glass-card'

interface Social {
  id: string
  platform: string
  username: string
  url: string
}

const PLATFORM_ICONS: Record<string, any> = {
  LinkedIn: Linkedin,
  Twitter: Twitter,
  GitHub: Github,
  Instagram: Instagram,
  Portfolio: Globe,
  Other: Share2,
}

export function SocialList({ initialSocials }: { initialSocials: Social[] }) {
  const [isOpen, setIsOpen] = useState(false)

  // Optimistic UI could be added here, but for now we rely on revalidatePath
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Your Digital Presence</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white gap-2">
              <Plus className="h-4 w-4" /> Add Link
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0A0A] border-white/10 text-white sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Social Profile</DialogTitle>
            </DialogHeader>
            <form action={async (formData) => {
                await createSocial(formData)
                setIsOpen(false)
            }} className="space-y-4 mt-4">
              
              <div className="space-y-2">
                <Label>Platform</Label>
                <Select name="platform" required>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                    {Object.keys(PLATFORM_ICONS).map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Username / Handle</Label>
                <Input id="username" name="username" placeholder="@username" className="bg-white/5 border-white/10" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">Profile URL</Label>
                <Input id="url" name="url" type="url" placeholder="https://..." className="bg-white/5 border-white/10" required />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-electric-blue text-white">Save Link</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {initialSocials.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                <Share2 className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No social links added yet. Build your network!</p>
            </div>
        )}

        {initialSocials.map((social) => {
            const Icon = PLATFORM_ICONS[social.platform] || Share2
            return (
                <GlassCard key={social.id} className="p-6 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/5 rounded-full text-white group-hover:text-electric-blue group-hover:bg-electric-blue/10 transition-colors">
                            <Icon className="w-6 h-6" />
                        </div>
                        <div className="overflow-hidden">
                            <p className="font-semibold text-white">{social.platform}</p>
                            <a href={social.url} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-electric-blue truncate block max-w-[150px]">
                                {social.username}
                            </a>
                        </div>
                    </div>
                    <form action={deleteSocial.bind(null, social.id)}>
                        <Button variant="ghost" size="icon" className="group/btn opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 className="w-4 h-4 text-muted-foreground group-hover/btn:text-red-400" />
                        </Button>
                    </form>
                </GlassCard>
            )
        })}
      </div>
    </div>
  )
}
