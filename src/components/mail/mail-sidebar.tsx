'use client'

import { 
  Inbox, 
  Star, 
  Send, 
  Trash2, 
  AlertCircle, 
  FileText,
  Tag
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface MailSidebarProps {
  currentCategory: string
  setCategory: (category: string) => void
  unreadCount?: number
}

const categories = [
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'starred', label: 'Starred', icon: Star },
  { id: 'sent', label: 'Sent', icon: Send },
  { id: 'drafts', label: 'Drafts', icon: FileText },
  { id: 'trash', label: 'Trash', icon: Trash2 },
  { id: 'spam', label: 'Spam', icon: AlertCircle },
]

export function MailSidebar({ currentCategory, setCategory, unreadCount = 0 }: MailSidebarProps) {
  return (
    <div className="w-64 flex flex-col h-full border-r border-white/5 p-4 space-y-4 bg-black/20 backdrop-blur-md">
      <div className="flex items-center justify-between px-2 mb-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground/50">Folders</h2>
      </div>

      <nav className="flex-1 space-y-1">
        {categories.map((category) => {
          const Icon = category.icon
          const isActive = currentCategory === category.id
          
          return (
            <Button
              key={category.id}
              variant="ghost"
              onClick={() => setCategory(category.id)}
              className={cn(
                "w-full justify-start gap-3 transition-all duration-300",
                isActive 
                  ? "bg-electric-blue/10 text-electric-blue shadow-[0_0_15px_rgba(68,162,218,0.1)] border-r-2 border-electric-blue" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive && "text-electric-blue")} />
              <span className="flex-1 text-left">{category.label}</span>
              {category.id === 'inbox' && unreadCount > 0 && (
                <span className="text-xs px-1.5 py-0.5 rounded-full bg-electric-blue text-white font-bold">
                  {unreadCount}
                </span>
              )}
            </Button>
          )
        })}
      </nav>

      <div className="pt-4 border-t border-white/5">
        <div className="px-2 mb-2">
           <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/30">Labels</h2>
        </div>
        <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-white/5">
                <Tag className="w-3 h-3 text-fresh-lime" />
                <span className="text-sm">University</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:bg-white/5">
                <Tag className="w-3 h-3 text-orange-400" />
                <span className="text-sm">Placements</span>
            </Button>
        </div>
      </div>
    </div>
  )
}
