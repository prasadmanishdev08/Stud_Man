'use client'

import { format } from 'date-fns'
import { 
  ExternalLink, 
  Maximize2, 
  ArrowLeft, 
  Star, 
  Trash2, 
  MoreHorizontal,
  Reply,
  Forward,
  Printer
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { GlassCard } from '@/components/ui/glass-card'
import type { Mail } from './mail-list'

interface MailDetailProps {
  mail: Mail | null
  onClose?: () => void
}

export function MailDetail({ mail, onClose }: MailDetailProps) {
  if (!mail) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-muted-foreground bg-black/10">
        <div className="w-24 h-24 bg-white/[0.02] rounded-full flex items-center justify-center mb-6 border border-white/5">
            <Maximize2 className="w-8 h-8 opacity-20" />
        </div>
        <h3 className="text-xl font-funky tracking-wide">Select an email to read</h3>
        <p className="text-sm opacity-50 max-w-[200px] text-center mt-2">Connecting your neural stream to the mailbox...</p>
      </div>
    )
  }

  const handleOpenNewTab = () => {
    // In a real app, this would be a specific URL like /dashboard/mail/[id]
    // For now, we'll just open a placeholder or the Gmail link if available
    window.open(`https://mail.google.com/mail/u/0/#inbox/${mail.id}`, '_blank')
  }

  const handleOpenNewWindow = () => {
    const width = 800
    const height = 900
    const left = (window.innerWidth - width) / 2
    const top = (window.innerHeight - height) / 2
    window.open(
        `https://mail.google.com/mail/u/0/#inbox/${mail.id}`, 
        'MailDetail', 
        `width=${width},height=${height},left=${left},top=${top},status=no,menubar=no,resizable=yes`
    )
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#050505]/60 backdrop-blur-sm overflow-hidden">
      {/* Detail Toolbar */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#050505]/95 z-10">
        <div className="flex items-center gap-2">
            {onClose && (
                <Button variant="ghost" size="icon" onClick={onClose} className="md:hidden">
                    <ArrowLeft className="w-4 h-4" />
                </Button>
            )}
            <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="hover:text-yellow-400">
                    <Star className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-red-400">
                    <Trash2 className="w-4 h-4" />
                </Button>
                <Separator orientation="vertical" className="h-4 mx-1" />
                <Button variant="ghost" size="icon">
                    <Printer className="w-4 h-4" />
                </Button>
            </div>
        </div>
        
        <div className="flex items-center gap-2">
            <Button 
                variant="outline" 
                size="sm" 
                onClick={handleOpenNewTab}
                className="hidden sm:flex border-white/10 hover:border-electric-blue/50 hover:bg-electric-blue/10"
            >
                <ExternalLink className="w-3.5 h-3.5 mr-2" /> New Tab
            </Button>
            <Button 
                variant="outline" 
                size="sm" 
                onClick={handleOpenNewWindow}
                className="hidden sm:flex border-white/10 hover:border-fresh-lime/50 hover:bg-fresh-lime/10"
            >
                <Maximize2 className="w-3.5 h-3.5 mr-2" /> New Window
            </Button>
            <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
            </Button>
        </div>
      </div>

      {/* Detail Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold text-white font-funky leading-tight">
                    {mail.subject}
                </h1>
                
                <div className="flex flex-wrap gap-2">
                    {mail.labels.map(label => (
                        <span key={label} className="text-xs px-2 py-0.5 rounded bg-electric-blue/10 border border-electric-blue/20 text-electric-blue font-bold uppercase">
                            {label}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12 border-2 border-white/5 ring-1 ring-electric-blue/20">
                        <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${mail.from.name}`} />
                        <AvatarFallback>{mail.from.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="text-white font-bold text-lg">{mail.from.name}</div>
                        <div className="text-sm text-muted-foreground">&lt;{mail.from.email}&gt;</div>
                    </div>
                </div>
                <div className="text-right text-sm text-muted-foreground hidden sm:block">
                    <div>{format(new Date(mail.date), 'MMMM d, yyyy')}</div>
                    <div className="text-xs opacity-50">{format(new Date(mail.date), 'h:mm a')}</div>
                </div>
            </div>

            <Separator className="bg-white/5" />

            <div className="text-muted-foreground leading-relaxed text-lg font-light min-h-[300px] whitespace-pre-wrap">
                {/* In a real app, this would be dangerouslySetInnerHTML for HTML content */}
                {mail.snippet}...
                
                {"\n\n"}
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                {"\n\n"}
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                {"\n\n"}
                Regards,
                {"\n"}
                {mail.from.name}
            </div>

            <div className="pt-10 flex gap-3">
                <Button className="bg-electric-blue hover:bg-electric-blue/90 text-white font-bold h-11 px-8">
                    <Reply className="w-4 h-4 mr-2" /> Reply
                </Button>
                <Button variant="outline" className="border-white/10 hover:bg-white/5 h-11 px-8">
                    <Forward className="w-4 h-4 mr-2" /> Forward
                </Button>
            </div>
        </div>
      </div>
    </div>
  )
}
