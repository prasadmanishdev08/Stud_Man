'use client'

import React, { useState, useEffect } from 'react'
import { GlassCard } from '@/components/ui/glass-card'
import { PageTransition } from '@/components/page-transition'
import {
    Calendar as CalendarIcon,
    ExternalLink,
    Plus,
    Trash2,
    Bell,
    Clock,
    CalendarDays,
    Globe
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { format } from 'date-fns'
import { createCalendarEvent, getCalendarEvents, deleteCalendarEvent } from '@/actions/calendar'
import { Badge } from '@/components/ui/badge'

export default function CalendarPage() {
    const [date, setDate] = useState<Date | undefined>(new Date())
    const [events, setEvents] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [entryType, setEntryType] = useState('event')

    const calendarUrl = "https://calendar.google.com/calendar/embed?src=prasadmanishus8910%40gmail.com&ctz=Asia%2FKolkata"

    useEffect(() => {
        loadEvents()
    }, [])

    async function loadEvents() {
        setIsLoading(true)
        const data = await getCalendarEvents()
        setEvents(data)
        setIsLoading(false)
    }

    async function handleAddEvent(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData()
        formData.append('title', title)
        formData.append('date', date ? format(date, 'yyyy-MM-dd') : '')
        formData.append('description', description)
        formData.append('type', entryType)

        const res = await createCalendarEvent(formData)

        if (res.success) {
            setIsDialogOpen(false)
            setTitle('')
            setDescription('')
            loadEvents()
        } else {
            alert(res.error || "Failed to add event")
        }
    }

    async function handleDelete(id: string) {
        const res = await deleteCalendarEvent(id)
        if (res.success) {
            loadEvents()
        }
    }

    const selectedDateEvents = events.filter(event =>
        date && format(new Date(event.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    )

    return (
        <PageTransition className="flex flex-1 flex-col gap-6 p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white font-funky flex items-center gap-3">
                        <CalendarIcon className="w-8 h-8 text-electric-blue" suppressHydrationWarning />
                        Scholar Schedule
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Manage your local reminders and view external syncs.
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-electric-blue hover:bg-electric-blue/80 text-white gap-2 shadow-lg shadow-electric-blue/20">
                                <Plus className="w-4 h-4" suppressHydrationWarning /> Add Event/Reminder
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-slate-900 border-white/10 text-white">
                            <DialogHeader>
                                <DialogTitle className="font-funky text-xl">New Schedule Entry</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleAddEvent} className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        id="title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="Exam, Project Deadline, etc."
                                        required
                                        className="bg-white/5 border-white/10"
                                        autoFocus
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="date">Date</Label>
                                        <Input
                                            id="date"
                                            name="date"
                                            type="date"
                                            defaultValue={date ? format(date, 'yyyy-MM-dd') : ''}
                                            required
                                            className="bg-white/5 border-white/10 [color-scheme:dark]"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="type">Type</Label>
                                        <Select value={entryType} onValueChange={setEntryType}>
                                            <SelectTrigger className="bg-white/5 border-white/10">
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                            <SelectContent className="bg-slate-900 border-white/10 text-white">
                                                <SelectItem value="event">Event</SelectItem>
                                                <SelectItem value="reminder">Reminder</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="description">Description (Optional)</Label>
                                    <Input
                                        id="description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Short detail..."
                                        className="bg-white/5 border-white/10"
                                    />
                                </div>
                                <DialogFooter className="pt-4">
                                    <Button type="submit" className="bg-electric-blue hover:bg-electric-blue/80 w-full">
                                        Save to Schedule
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>

                    <Button asChild variant="outline" className="border-white/10 hover:bg-white/5 text-white gap-2">
                        <a href={calendarUrl} target="_blank">
                            <Globe className="w-4 h-4" suppressHydrationWarning /> Go to Studio
                        </a>
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="scholar" className="w-full">
                <TabsList className="bg-white/5 border border-white/10 p-1 mb-4 h-12">
                    <TabsTrigger value="scholar" className="font-funky tracking-wide data-[state=active]:bg-electric-blue data-[state=active]:text-white">
                        <CalendarDays className="w-4 h-4 mr-2" suppressHydrationWarning /> Scholar View
                    </TabsTrigger>
                    <TabsTrigger value="external" className="font-funky tracking-wide data-[state=active]:bg-fresh-lime data-[state=active]:text-black">
                        <Clock className="w-4 h-4 mr-2" suppressHydrationWarning /> External Sync
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="scholar" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Calendar Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            <GlassCard className="p-4 border-white/10" variant="glow">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    className="rounded-md border-0"
                                />
                            </GlassCard>

                            <GlassCard className="p-4 border-white/10 bg-electric-blue/5">
                                <h3 className="text-sm font-bold text-electric-blue uppercase tracking-widest mb-3 flex items-center gap-2">
                                    <Bell className="w-4 h-4" suppressHydrationWarning /> Quick Insight
                                </h3>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    You have <span className="text-white font-bold">{events.length}</span> total entries.
                                    {selectedDateEvents.length > 0
                                        ? ` ${selectedDateEvents.length} items scheduled for ${date ? format(date, 'MMM do') : 'today'}.`
                                        : " Nothing scheduled for the selected date."}
                                </p>
                            </GlassCard>
                        </div>

                        {/* Interactive List */}
                        <div className="lg:col-span-8">
                            <GlassCard className="h-full min-h-[400px] flex flex-col border-white/10" variant="glow">
                                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                    <h2 className="text-xl font-bold font-funky text-white">
                                        Schedule for {date ? format(date, 'MMMM do, yyyy') : 'Selected Date'}
                                    </h2>
                                    <Badge variant="outline" className="border-electric-blue/50 text-electric-blue">
                                        {selectedDateEvents.length} Entries
                                    </Badge>
                                </div>

                                <div className="flex-1 p-6 space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar">
                                    {isLoading ? (
                                        <div className="flex items-center justify-center h-full text-muted-foreground">Loading events...</div>
                                    ) : selectedDateEvents.length === 0 ? (
                                        <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                                <CalendarIcon className="w-8 h-8 text-white/20" suppressHydrationWarning />
                                            </div>
                                            <p className="text-muted-foreground max-w-[200px]">No events or reminders for this day.</p>
                                        </div>
                                    ) : (
                                        selectedDateEvents.map((event) => (
                                            <div
                                                key={event.id}
                                                className="group flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-electric-blue/30 hover:bg-white/[0.08] transition-all"
                                            >
                                                <div className="flex items-start gap-4">
                                                    <div className={`mt-1 w-2 h-2 rounded-full ${event.type === 'reminder' ? 'bg-fresh-lime shadow-[0_0_10px_rgba(163,230,53,0.5)]' : 'bg-electric-blue shadow-[0_0_10px_rgba(68,162,218,0.5)]'}`} />
                                                    <div>
                                                        <h4 className="font-bold text-white group-hover:text-electric-blue transition-colors">{event.title}</h4>
                                                        {event.description && <p className="text-sm text-muted-foreground mt-0.5">{event.description}</p>}
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <Badge variant="secondary" className="text-[10px] uppercase h-5 bg-white/10 text-white/70">
                                                                {event.type}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDelete(event.id)}
                                                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-all"
                                                >
                                                    <Trash2 className="w-4 h-4" suppressHydrationWarning />
                                                </Button>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </GlassCard>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="external">
                    <GlassCard className="flex-1 min-h-[600px] overflow-hidden p-0 relative border-white/10" variant="glow">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue/5 blur-[80px] -mr-32 -mt-32 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-fresh-lime/5 blur-[80px] -ml-32 -mb-32 pointer-events-none" />

                        <iframe
                            src={calendarUrl}
                            style={{ border: 0 }}
                            className="w-full h-full min-h-[600px] rounded-xl opacity-90 grayscale-[0.2] invert-[0.05]"
                            frameBorder="0"
                            scrolling="no"
                        ></iframe>
                    </GlassCard>
                </TabsContent>
            </Tabs>
        </PageTransition>
    )
}
