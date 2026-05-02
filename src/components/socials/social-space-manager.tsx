'use client'

import { useState, useEffect } from 'react'
import {
    Plus,
    Trash2,
    Globe,
    Linkedin,
    Twitter,
    Github,
    Code2,
    Terminal,
    ExternalLink,
    Code,
    Instagram,
    Send,
    MessageSquare,
    Hash,
    Layers,
    UserCircle,
    Cpu
} from 'lucide-react'
import { createSocial, deleteSocial } from '@/actions/socials'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { GlassCard } from '@/components/ui/glass-card'
import { cn } from '@/lib/utils'
import { LeetCodeStats } from './leetcode-stats'
import { GitHubStats } from './github-stats'
import { LinkedInStats } from './linkedin-stats'
import { LinkedInConnect } from './linkedin-connect'
import { GitHubConnect } from './github-connect'
import { InstagramStats } from './instagram-stats'

interface Social {
    id: string
    platform: string
    url: string
    username?: string
}

const CATEGORIES = [
    {
        label: "Main Socials",
        platforms: [
            { name: 'Instagram', icon: Instagram, color: 'hover:text-pink-500' },
            { name: 'Twitter / X', icon: Twitter, color: 'hover:text-blue-400' },
            { name: 'Telegram', icon: Send, color: 'hover:text-sky-500' },
        ]
    },
    {
        label: "Communities",
        platforms: [
            { name: 'Reddit', icon: MessageSquare, color: 'hover:text-orange-600' },
            { name: 'Quora', icon: Hash, color: 'hover:text-red-600' },
        ]
    }
]

const ALL_PLATFORMS = CATEGORIES.flatMap(c => c.platforms);

export function SocialSpaceManager({ 
    initialSocials, 
    posts = [], 
    achievements = [] 
}: { 
    initialSocials: Social[], 
    posts?: any[], 
    achievements?: any[] 
}) {
    const [mounted, setMounted] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return <div className="space-y-8 opacity-0" />
    }

    async function handleSubmit(formData: FormData) {
        setIsSubmitting(true)
        setError(null)
        const result = await createSocial(formData)
        setIsSubmitting(false)

        if (result?.error) {
            setError(result.error)
        } else {
            setIsOpen(false)
        }
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-4xl font-black tracking-tighter text-white bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent italic uppercase">
                        Socio
                    </h2>
                    <p className="text-muted-foreground mt-2 max-w-lg text-lg leading-relaxed">
                        Your unified command center for digital identity, professional nodes, and community presence.
                    </p>
                </div>
                <Dialog open={isOpen} onOpenChange={(val) => {
                    setIsOpen(val)
                    if (!val) setError(null)
                }}>
                    <DialogTrigger asChild>
                        <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white gap-2 h-12 px-6 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(68,162,218,0.3)]">
                            <Plus className="h-5 w-5" /> Expand Network
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#0A0A0A] border-white/10 text-white sm:max-w-md backdrop-blur-xl">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-bold italic tracking-tight">ADD NEW CONNECTION</DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                                Select a platform to integrate into your social space.
                            </DialogDescription>
                        </DialogHeader>
                        <form action={handleSubmit} className="space-y-6 mt-6">
                            {error && (
                                <div className="p-4 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm font-medium">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <Label className="text-xs uppercase tracking-widest font-bold opacity-50">Core Platform</Label>
                                <Select name="platform" required onValueChange={setSelectedPlatform}>
                                    <SelectTrigger className="bg-white/5 border-white/10 h-12">
                                        <SelectValue placeholder="Identify Platform" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                        {CATEGORIES.map(category => (
                                            <SelectGroup key={category.label}>
                                                <SelectLabel className="text-[10px] uppercase tracking-[0.2em] font-black text-electric-blue py-2 px-2 opacity-50">{category.label}</SelectLabel>
                                                {category.platforms.map(p => (
                                                    <SelectItem key={p.name} value={p.name} className="py-3 cursor-pointer">
                                                        <div className="flex items-center gap-3">
                                                            <p.icon className="w-4 h-4" />
                                                            <span>{p.name}</span>
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {selectedPlatform === 'GitHub' ? (
                                <div className="space-y-4 pt-2">
                                    <GlassCard className="p-4 bg-white/[0.02]">
                                        <p className="text-xs text-muted-foreground leading-relaxed">
                                            OAuth integration enabled. Synchronize repositories, activity heatmaps, and contribution metrics automatically.
                                        </p>
                                    </GlassCard>
                                    <GitHubConnect />
                                    <div className="relative py-4">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-white/5" />
                                        </div>
                                        <div className="relative flex justify-center text-[9px] uppercase font-black tracking-[0.3em]">
                                            <span className="bg-[#0A0A0A] px-4 text-white/20 italic">Manual Override</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="url">Profile URL</Label>
                                        <Input
                                            id="url"
                                            name="url"
                                            type="url"
                                            placeholder="https://github.com/identity"
                                            className="bg-white/5 border-white/10 h-11"
                                            required
                                        />
                                    </div>
                                </div>
                            ) : selectedPlatform === 'LinkedIn' ? (
                                <div className="space-y-4 pt-2">
                                    <GlassCard className="p-4 bg-white/[0.02]">
                                        <p className="text-xs text-muted-foreground leading-relaxed">
                                            OAuth tunnel active. Bridge professional credentials and employment history to your hub.
                                        </p>
                                    </GlassCard>
                                    <LinkedInConnect />
                                    <div className="relative py-4">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-white/5" />
                                        </div>
                                        <div className="relative flex justify-center text-[9px] uppercase font-black tracking-[0.3em]">
                                            <span className="bg-[#0A0A0A] px-4 text-white/20 italic">Manual Override</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="url">LinkedIn Node URL</Label>
                                        <Input
                                            id="url"
                                            name="url"
                                            type="url"
                                            placeholder="https://linkedin.com/in/identity"
                                            className="bg-white/5 border-white/10 h-11"
                                            required
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="url" className="text-xs uppercase tracking-widest font-bold opacity-50">Access Point URL</Label>
                                        <Input
                                            id="url"
                                            name="url"
                                            type="url"
                                            placeholder="https://..."
                                            className="bg-white/5 border-white/10 h-11 transition-all focus:ring-1 focus:ring-electric-blue"
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-end gap-3 pt-6 border-t border-white/5">
                                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)} className="rounded-full font-bold">
                                    ABORT
                                </Button>
                                <Button type="submit" className="bg-electric-blue text-white rounded-full font-bold px-8 transition-all hover:shadow-[0_0_15px_rgba(68,162,218,0.4)]" disabled={isSubmitting}>
                                    {isSubmitting ? 'UPLOADING...' : 'INITIALIZE'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {initialSocials.filter(s => ALL_PLATFORMS.some(p => p.name === s.platform)).length === 0 && (
                    <div className="col-span-full text-center py-24 border-2 border-dashed border-white/5 rounded-[2rem] bg-white/[0.02] transition-colors hover:border-white/10 group">
                        <div className="relative mx-auto w-24 h-24 mb-6">
                            <div className="absolute inset-0 bg-electric-blue/20 rounded-full blur-2xl group-hover:bg-electric-blue/40 transition-all duration-700 animate-pulse" />
                            <Globe className="relative w-full h-full text-electric-blue opacity-40 group-hover:opacity-100 transition-all duration-700" />
                        </div>
                        <p className="text-2xl font-black text-white/60 tracking-tight italic uppercase">No Active Connections</p>
                        <p className="text-muted-foreground mt-3 max-w-sm mx-auto font-medium leading-relaxed">
                            Your social space is currently dormant. Bridge your digital presence to activate your network.
                        </p>
                    </div>
                )}

                {initialSocials.filter(s => ALL_PLATFORMS.some(p => p.name === s.platform)).map((social) => {
                    const platform = ALL_PLATFORMS.find(p => p.name === social.platform)
                    const Icon = platform?.icon || Globe
                    const hoverColor = platform?.color || 'group-hover:text-electric-blue'

                    const extractUsername = (url: string, platformName: string) => {
                        try {
                            const patterns: Record<string, RegExp> = {
                                'LeetCode': /(?:www\.)?leetcode\.com\/(?:u\/)?([^\/\s\?#]+)/i,
                                'GitHub': /(?:www\.)?github\.com\/([^\/\s\?#]+)/i,
                                'LinkedIn': /(?:www\.)?linkedin\.com\/in\/([^\/\s\?#]+)/i,
                                'Twitter / X': /(?:www\.)?(?:twitter\.com|x\.com)\/([^\/\s\?#]+)/i,
                                'Instagram': /(?:www\.)?instagram\.com\/([^\/\s\?#]+)/i,
                                'Reddit': /(?:www\.)?reddit\.com\/user\/([^\/\s\?#]+)/i,
                                'Telegram': /(?:t\.me|telegram\.me)\/([^\/\s\?#]+)/i,
                            }
                            const match = url.match(patterns[platformName])
                            return match ? `@${match[1]}` : 'IDENTITY UNKNOWN'
                        } catch (e) {
                            return 'IDENTITY UNKNOWN'
                        }
                    }

                    return (
                        <GlassCard key={social.id} className="p-6 flex flex-col group hover:border-electric-blue/40 transition-all duration-500 overflow-hidden rounded-[1.5rem] bg-black/40 border-white/5 shadow-2xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/5 rounded-full blur-[60px] -mr-16 -mt-16 group-hover:bg-electric-blue/15 transition-all duration-700" />

                            <div className="flex items-start justify-between relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className={cn("p-4 bg-white/5 rounded-[1rem] text-white transition-all duration-500 transform group-hover:scale-110", hoverColor)}>
                                        <Icon className="w-7 h-7" />
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="font-black text-white text-xl leading-tight italic tracking-tighter uppercase">{social.platform}</p>
                                        <p className="text-[10px] text-electric-blue mt-1 uppercase tracking-widest font-black opacity-80 group-hover:opacity-100 transition-all">
                                            {extractUsername(social.url, social.platform)}
                                        </p>
                                    </div>
                                </div>

                                <form action={deleteSocial.bind(null, social.id)}>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-white/20 hover:text-red-500 hover:bg-red-500/10 transition-all rounded-full h-8 w-8"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </form>
                            </div>

                            <div className="mt-8 relative z-10">
                                {social.platform === 'LeetCode' && (
                                    <div className="animate-in slide-in-from-bottom-2 duration-700">
                                        <LeetCodeStats username={social.url.match(/(?:www\.)?leetcode\.com\/(?:u\/)?([^\/\s\?#]+)/i)?.[1] || ''} />
                                    </div>
                                )}

                                {social.platform === 'GitHub' && (
                                    <div className="animate-in slide-in-from-bottom-2 duration-700">
                                        <GitHubStats username={social.url.match(/(?:www\.)?github\.com\/([^\/\s\?#]+)/i)?.[1] || ''} />
                                    </div>
                                )}

                                {social.platform === 'LinkedIn' && (
                                    <div className="animate-in slide-in-from-bottom-2 duration-700 border-t border-white/5 pt-4">
                                        <LinkedInStats
                                            url={social.url}
                                            username={social.url.match(/(?:www\.)?linkedin\.com\/in\/([^\/\s\?#]+)/i)?.[1]}
                                        />
                                    </div>
                                )}

                                {social.platform === 'Instagram' && (
                                    <div className="animate-in slide-in-from-bottom-2 duration-700 border-t border-white/5 pt-4">
                                        <InstagramStats posts={posts} achievements={achievements} />
                                    </div>
                                )}
                            </div>

                            <Button
                                asChild
                                className="mt-auto w-full bg-white/5 border border-white/10 text-white hover:bg-electric-blue hover:text-white hover:border-electric-blue transition-all duration-500 rounded-xl font-bold italic tracking-wider h-11 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 shadow-lg shadow-electric-blue/20"
                            >
                                <a
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2"
                                >
                                    ENGAGE <ExternalLink className="w-4 h-4" />
                                </a>
                            </Button>
                        </GlassCard>
                    )
                })}
            </div>
        </div>
    )
}
