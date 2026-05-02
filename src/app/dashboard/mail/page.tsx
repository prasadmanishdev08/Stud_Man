'use client'

import { useState, useEffect } from 'react'
import { PageTransition } from '@/components/page-transition'
import { MailSidebar } from '@/components/mail/mail-sidebar'
import { MailList, type Mail } from '@/components/mail/mail-list'
import { MailDetail } from '@/components/mail/mail-detail'
import { cn } from '@/lib/utils'

// Mock Data
const MOCK_MAILS: Mail[] = [
  {
    id: '1',
    from: { name: 'Placement Cell', email: 'placements@university.edu' },
    subject: 'Upcoming Internship Opportunity: Google Summer Reveal',
    snippet: 'Dear Student, We are excited to announce that Google has opened their summer internship applications. Please find the details attached...',
    date: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    isRead: false,
    isStarred: true,
    labels: ['Placement', 'Important']
  },
  {
    id: '2',
    from: { name: 'HackerRank Support', email: 'support@hackerrank.com' },
    subject: 'Your Weekly Coding Performance Report',
    snippet: 'Congratulations! You solved 15 challenges this week. Your ranking has improved by 420 places globally. Keep up the high score...',
    date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    isRead: false,
    isStarred: false,
    labels: ['SkillVault']
  },
  {
    id: '3',
    from: { name: 'Prof. Manish Prasad', email: 'm.prasad@university.edu' },
    subject: 'Feedback on your AI Research Proposal',
    snippet: 'I have reviewed your proposal regarding Agentic AI workflows. The architecture looks solid, but I would suggest exploring the Supabase integration further...',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    isRead: true,
    isStarred: true,
    labels: ['University', 'Research']
  },
  {
    id: '4',
    from: { name: 'GitHub', email: 'noreply@github.com' },
    subject: '[Action Required] Your OAuth Token is Expiring',
    snippet: 'Security alert: One of your personalized access tokens for your "Stud-Man" repository is set to expire in 3 days. Please rotate it...',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    isRead: true,
    isStarred: false,
    labels: ['DevOps', 'Security']
  },
  {
    id: '5',
    from: { name: 'NVIDIA GTC', email: 'events@nvidia.com' },
    subject: 'Invitation to Jensen Huang Keynote Live',
    snippet: 'The future of Generative AI is here. Join us for a special keynote session where we reveal the next generation of Blackwell architecture...',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 1 week ago
    isRead: true,
    isStarred: false,
    labels: ['AI', 'Event']
  }
]

export default function MailPage() {
  const [currentCategory, setCategory] = useState('inbox')
  const [mails, setMails] = useState<Mail[]>(MOCK_MAILS)
  const [selectedMailId, setSelectedMailId] = useState<string | undefined>(MOCK_MAILS[0].id)
  const [viewingDetail, setViewingDetail] = useState(false)

  const selectedMail = mails.find(m => m.id === selectedMailId) || null

  const handleSelectMail = (id: string) => {
    setSelectedMailId(id)
    setViewingDetail(true)
    
    // Mark as read
    setMails(prev => prev.map(m => 
      m.id === id ? { ...m, isRead: true } : m
    ))
  }

  return (
    <PageTransition className="flex h-screen overflow-hidden bg-[#020202]">
        {/* Main 3-Column Layout */}
        <div className="flex flex-1 w-full relative">
            
            {/* Column 1: Categories (Sidebar) - Hidden on mobile if viewing mail */}
            <div className={cn(
                "hidden md:flex transition-all",
                viewingDetail ? "md:w-16" : "md:w-64" // Optional: collapse sidebar when reading? 
                // Actually lets keep it fixed for now for better UX
            )}>
                <MailSidebar 
                    currentCategory={currentCategory} 
                    setCategory={setCategory} 
                    unreadCount={mails.filter(m => !m.isRead).length}
                />
            </div>

            {/* Column 2: Mesh List - Hidden on mobile if viewing mail */}
            <div className={cn(
                "flex-1 md:flex-none md:w-[400px] border-r border-white/5 z-20 transition-all",
                viewingDetail ? "hidden md:block" : "flex"
            )}>
                <MailList 
                    mails={mails} 
                    selectedMailId={selectedMailId} 
                    onSelectMail={handleSelectMail} 
                />
            </div>

            {/* Column 3: Detail View - Shown on mobile if viewing mail */}
            <div className={cn(
                "flex-1 z-30 transition-all",
                viewingDetail ? "flex" : "hidden md:flex"
            )}>
                <MailDetail 
                    mail={selectedMail} 
                    onClose={() => setViewingDetail(false)}
                />
            </div>

        </div>

        {/* Dynamic Background Effects */}
        <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-electric-blue/5 rounded-full blur-[150px] pointer-events-none -z-10" />
        <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-fresh-lime/5 rounded-full blur-[150px] pointer-events-none -z-10" />
    </PageTransition>
  )
}
