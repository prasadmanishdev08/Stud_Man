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
    Layers,
    MessageSquare,
    Hash
} from 'lucide-react'
import { createSocial, deleteSocial } from '@/actions/socials'
import { LeetCodeStats } from './leetcode-stats'
import { GitHubStats } from './github-stats'
import { LinkedInStats } from './linkedin-stats'
import { LinkedInConnect } from './linkedin-connect'
import { GitHubConnect } from './github-connect'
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
import { cn } from '@/lib/utils'

interface Social {
    id: string
    platform: string
    url: string
}

const PLATFORMS = [
    { name: 'LinkedIn', icon: Linkedin },
    { name: 'GitHub', icon: Github },
    { name: 'Portfolio website', icon: Globe },
    { name: 'Kaggle', icon: Terminal },
    { name: 'LeetCode', icon: Code2 },
    { name: 'CodeChef', icon: Code },
    { name: 'HackerRank', icon: Terminal },
    { name: 'Stack Overflow', icon: Code },
    { name: 'Dev.to', icon: Globe },
    { name: 'Hashnode', icon: Layers },
    { name: 'Behance', icon: Globe },
    { name: 'Dribbble', icon: Globe },
]

export function SocialLinkManager({ initialSocials }: { initialSocials: Social[] }) {
    const [mounted, setMounted] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return <div className="space-y-6 opacity-0" />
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
        <div className="space-y-6" suppressHydrationWarning>
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white font-funky">CrewNet</h2>
                    <p className="text-muted-foreground mt-1">Manage your digital footprints and social identity.</p>
                </div>
                <Dialog open={isOpen} onOpenChange={(val) => {
                    setIsOpen(val)
                    if (!val) setError(null)
                }}>
                    <DialogTrigger asChild>
                        <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white gap-2">
                            <Plus className="h-4 w-4" /> Add Link
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#0A0A0A] border-white/10 text-white sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Add Social / Professional Link</DialogTitle>
                        </DialogHeader>
                        <form action={handleSubmit} className="space-y-4 mt-4">
                            {error && (
                                <div className="p-3 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400 text-sm">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-2">
                                <Label>Platform</Label>
                                <Select name="platform" required onValueChange={setSelectedPlatform}>
                                    <SelectTrigger className="bg-white/5 border-white/10">
                                        <SelectValue placeholder="Select platform" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                                        {PLATFORMS.map(p => (
                                            <SelectItem key={p.name} value={p.name}>{p.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {selectedPlatform === 'GitHub' ? (
                                <div className="pt-2">
                                    <p className="text-xs text-muted-foreground mb-4">
                                        Connecting via OAuth is recommended. It allows us to sync your status, repositories, and contribution data automatically.
                                    </p>
                                    <GitHubConnect />
                                    <div className="relative my-6">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-white/5" />
                                        </div>
                                        <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                                            <span className="bg-[#0A0A0A] px-2 text-white/30">Or link manually</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="url">GitHub Profile URL</Label>
                                        <Input
                                            id="url"
                                            name="url"
                                            type="url"
                                            placeholder="https://github.com/yourusername"
                                            className="bg-white/5 border-white/10"
                                            required
                                        />
                                    </div>
                                </div>
                            ) : selectedPlatform === 'LinkedIn' ? (
                                <div className="pt-2">
                                    <p className="text-xs text-muted-foreground mb-4">
                                        Connecting via OAuth is recommended. It allows us to sync your professional profile details automatically.
                                    </p>
                                    <LinkedInConnect />
                                    <div className="relative my-6">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-white/5" />
                                        </div>
                                        <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                                            <span className="bg-[#0A0A0A] px-2 text-white/30">Or link manually</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="url">LinkedIn Profile URL</Label>
                                        <Input
                                            id="url"
                                            name="url"
                                            type="url"
                                            placeholder="https://www.linkedin.com/in/yourusername"
                                            className="bg-white/5 border-white/10"
                                            required
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Label htmlFor="url">Full URL</Label>
                                    <Input
                                        id="url"
                                        name="url"
                                        type="url"
                                        placeholder="https://..."
                                        className="bg-white/5 border-white/10"
                                        required
                                    />
                                </div>
                            )}

                            <div className="flex justify-end gap-2 pt-4">
                                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                                <Button type="submit" className="bg-electric-blue text-white" disabled={isSubmitting}>
                                    {isSubmitting ? 'Saving...' : 'Add Connection'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {initialSocials.filter(s => PLATFORMS.some(p => p.name === s.platform)).length === 0 && (
                    <div className="col-span-full text-center py-16 border-2 border-dashed border-white/5 rounded-2xl bg-white/[0.02]">
                        <Globe className="w-12 h-12 mx-auto mb-4 opacity-20 text-electric-blue" />
                        <p className="text-xl font-medium text-white/60">No digital footprints yet</p>
                        <p className="text-sm text-muted-foreground mt-2">Add your first professional link to start building your profile.</p>
                    </div>
                )}

                {initialSocials.filter(s => PLATFORMS.some(p => p.name === s.platform)).map((social) => {
                    const platform = PLATFORMS.find(p => p.name === social.platform)
                    const Icon = platform?.icon || Globe

                    const getLeetCodeUsername = (url: string) => {
                        try {
                            const match = url.match(/(?:www\.)?leetcode\.com\/(?:u\/)?([^\/\s\?#]+)/i)
                            return match ? match[1] : null
                        } catch (e) {
                            return null
                        }
                    }

                    const getGitHubUsername = (url: string) => {
                        try {
                            const match = url.match(/(?:www\.)?github\.com\/([^\/\s\?#]+)/i)
                            return match ? match[1] : null
                        } catch (e) {
                            return null
                        }
                    }

                    const getLinkedInUsername = (url: string) => {
                        try {
                            const match = url.match(/(?:www\.)?linkedin\.com\/in\/([^\/\s\?#]+)/i)
                            return match ? match[1] : null
                        } catch (e) {
                            return null
                        }
                    }

                    return (
                        <GlassCard key={social.id} className="p-5 flex flex-col group hover:border-electric-blue/30 transition-all relative">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-white/5 rounded-xl text-white group-hover:text-electric-blue group-hover:bg-electric-blue/10 transition-all">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="font-bold text-white text-lg leading-tight">{social.platform}</p>
                                        <p className="text-[10px] text-muted-foreground mt-1 truncate max-w-[120px] opacity-50 uppercase tracking-widest font-bold">Connected Profile</p>
                                    </div>
                                </div>

                                <form action={deleteSocial.bind(null, social.id)}>
                                    <Button
                                        variant="ghost"
                                        size="icon-xs"
                                        className="text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-colors"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </Button>
                                </form>
                            </div>

                            {social.platform === 'LeetCode' && (
                                <div className="mb-6">
                                    <LeetCodeStats username={getLeetCodeUsername(social.url) || ''} />
                                </div>
                            )}

                            {social.platform === 'GitHub' && (
                                <div className="mb-6">
                                    <GitHubStats username={getGitHubUsername(social.url) || ''} />
                                </div>
                            )}

                            {social.platform === 'LinkedIn' && (
                                <div className="mb-6">
                                    <LinkedInStats
                                        url={social.url}
                                        username={getLinkedInUsername(social.url)}
                                    />
                                </div>
                            )}

                            <Button
                                asChild
                                className="w-full bg-white/5 border border-white/10 text-white hover:bg-electric-blue hover:text-white hover:border-electric-blue transition-all group/btn"
                            >
                                <a
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2"
                                >
                                    Open {social.platform} <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                </a>
                            </Button>
                        </GlassCard>
                    )
                })}
            </div>
        </div>
    )
}
