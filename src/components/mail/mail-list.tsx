'use client'

import { format } from 'date-fns'
import { Star, Inbox, MoreVertical } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export interface Mail {
  id: string
  from: {
    name: string
    email: string
  }
  subject: string
  snippet: string
  date: string
  isRead: boolean
  isStarred: boolean
  labels: string[]
}

interface MailListProps {
  mails: Mail[]
  selectedMailId?: string
  onSelectMail: (mailId: string) => void
}

export function MailList({ mails, selectedMailId, onSelectMail }: MailListProps) {
  return (
    <div className="flex-1 flex flex-col h-full bg-black/40 border-r border-white/5">
      <div className="p-4 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#050505]/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold font-funky text-white flex items-center gap-2">
            <Inbox className="w-5 h-5 text-electric-blue" /> Inbox
        </h2>
        <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-electric-blue border-electric-blue/30">
                {mails.filter(m => !m.isRead).length} New
            </Badge>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {mails.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-8 text-center">
            <Inbox className="w-12 h-12 mb-4 opacity-20" />
            <p className="font-funky tracking-wider">Empty Inbox. Pure Peace.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {mails.map((mail) => (
              <div
                key={mail.id}
                onClick={() => onSelectMail(mail.id)}
                className={cn(
                  "p-4 cursor-pointer transition-all duration-300 relative group",
                  selectedMailId === mail.id 
                    ? "bg-electric-blue/10" 
                    : "hover:bg-white/[0.03]",
                  !mail.isRead && "after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1 after:bg-electric-blueShadow"
                )}
              >
                {!mail.isRead && (
                    <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-electric-blue shadow-[0_0_8px_rgba(68,162,218,1)]" />
                )}

                <div className="flex items-start justify-between mb-1">
                  <span className={cn(
                    "text-sm font-medium transition-colors",
                    mail.isRead ? "text-muted-foreground" : "text-white font-bold"
                  )}>
                    {mail.from.name}
                  </span>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {format(new Date(mail.date), 'MMM d, h:mm a')}
                  </span>
                </div>

                <div className={cn(
                  "text-xs mb-1 line-clamp-1 transition-colors",
                  mail.isRead ? "text-muted-foreground/80" : "text-electric-blue font-semibold"
                )}>
                  {mail.subject}
                </div>

                <div className="text-sm text-muted-foreground line-clamp-2 leading-relaxed opacity-70">
                  {mail.snippet}
                </div>

                <div className="mt-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-1">
                        {mail.labels.map(label => (
                            <span key={label} className="text-xs px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-muted-foreground uppercase tracking-tighter">
                                {label}
                            </span>
                        ))}
                    </div>
                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="w-7 h-7 hover:text-yellow-400">
                            <Star className={cn("w-3.5 h-3.5", mail.isStarred && "fill-yellow-400 text-yellow-400")} />
                        </Button>
                        <Button variant="ghost" size="icon" className="w-7 h-7">
                            <MoreVertical className="w-3.5 h-3.5" />
                        </Button>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
