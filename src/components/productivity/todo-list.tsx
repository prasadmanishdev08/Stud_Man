'use client'

import { useState, useTransition, useMemo } from 'react'
import { Plus, Check, Trash2, Calendar, Search, Filter, AlertCircle, CheckCircle2, Circle, Trophy, Zap, TrendingUp, MoreVertical } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { createTodo, toggleTodo, deleteTodo } from '@/actions/productivity'
import { GlassCard } from '@/components/ui/glass-card'
import { cn } from '@/lib/utils'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function TodoList({ initialTodos }: { initialTodos: any[] }) {
    const [isPending, startTransition] = useTransition()
    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState('Medium')
    const [searchQuery, setSearchQuery] = useState('')
    const [filterTab, setFilterTab] = useState('active')

    async function handleAdd(e: React.FormEvent) {
        e.preventDefault()
        if (!title.trim()) return

        const formData = new FormData()
        formData.append('title', title)
        formData.append('priority', priority)

        startTransition(async () => {
            await createTodo(formData)
            setTitle('')
        })
    }

    const filteredTodos = useMemo(() => {
        return initialTodos.filter(todo => {
            const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase())
            const matchesTab =
                filterTab === 'all' ? true :
                    filterTab === 'active' ? !todo.is_completed :
                        todo.is_completed
            return matchesSearch && matchesTab
        })
    }, [initialTodos, searchQuery, filterTab])

    const stats = useMemo(() => {
        const total = initialTodos.length
        const completed = initialTodos.filter(t => t.is_completed).length
        const pending = total - completed
        const efficiency = total > 0 ? Math.round((completed / total) * 100) : 0
        return { total, completed, pending, efficiency }
    }, [initialTodos])

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            {/* Advanced Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <GlassCard className="p-4 border-white/5 bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-electric-blue/20 rounded-lg text-electric-blue">
                            <TrendingUp className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Efficiency</p>
                            <p className="text-xl font-bold text-white font-funky">{stats.efficiency}%</p>
                        </div>
                    </div>
                </GlassCard>
                <GlassCard className="p-4 border-white/5 bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-fresh-lime/20 rounded-lg text-fresh-lime">
                            <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Done</p>
                            <p className="text-xl font-bold text-white font-funky">{stats.completed}</p>
                        </div>
                    </div>
                </GlassCard>
                <GlassCard className="p-4 border-white/5 bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400">
                            <Zap className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Pending</p>
                            <p className="text-xl font-bold text-white font-funky">{stats.pending}</p>
                        </div>
                    </div>
                </GlassCard>
                <GlassCard className="p-4 border-white/5 bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                            <Trophy className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Focus Level</p>
                            <p className="text-sm font-bold text-white">
                                {stats.efficiency > 80 ? 'Elite' : stats.efficiency > 50 ? 'Steady' : 'Emerging'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </div>

            {/* Main Interaction Area */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <Tabs value={filterTab} onValueChange={setFilterTab} className="w-full md:w-auto">
                    <TabsList className="bg-white/5 border border-white/10 p-1">
                        <TabsTrigger value="active" className="data-[state=active]:bg-electric-blue data-[state=active]:text-white">Active</TabsTrigger>
                        <TabsTrigger value="completed" className="data-[state=active]:bg-fresh-lime data-[state=active]:text-black">Completed</TabsTrigger>
                        <TabsTrigger value="all" className="data-[state=active]:bg-white/10">All</TabsTrigger>
                    </TabsList>
                </Tabs>

                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search tasks..."
                        className="pl-10 bg-white/5 border-white/10 h-10 rounded-xl"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Advanced Input */}
            <GlassCard className="p-2 group focus-within:border-electric-blue/50 transition-all border-dashed border-2 border-white/10">
                <form onSubmit={handleAdd} className="flex gap-2 items-center">
                    <Select value={priority} onValueChange={setPriority}>
                        <SelectTrigger className="w-[110px] bg-white/5 border-white/10 h-12 rounded-xl">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                            <SelectItem value="High" className="text-red-400 font-bold">High</SelectItem>
                            <SelectItem value="Medium" className="text-yellow-400 font-bold">Medium</SelectItem>
                            <SelectItem value="Low" className="text-green-400 font-bold">Low</SelectItem>
                        </SelectContent>
                    </Select>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Push your limits. Add a task."
                        className="bg-transparent border-none text-lg h-12 focus-visible:ring-0 placeholder:text-muted-foreground/30 font-medium"
                        disabled={isPending}
                    />
                    <Button
                        type="submit"
                        className="h-10 px-6 bg-electric-blue text-white rounded-xl hover:bg-electric-blue/90 font-bold transition-all hover:scale-105 active:scale-95"
                        disabled={!title.trim() || isPending}
                    >
                        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-5 h-5 mr-1" />}
                        Add
                    </Button>
                </form>
            </GlassCard>

            {/* Refined Task List */}
            <div className="grid gap-3">
                {filteredTodos.map(todo => (
                    <GlassCard
                        key={todo.id}
                        className={cn(
                            "group flex items-center gap-4 p-4 hover:bg-white/10 transition-all border-white/5",
                            todo.is_completed && "opacity-60 bg-transparent grayscale"
                        )}
                    >
                        {/* Status Toggle */}
                        <button
                            onClick={async () => { await toggleTodo(todo.id, !todo.is_completed) }}
                            className={cn(
                                "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                                todo.is_completed ? "bg-fresh-lime border-fresh-lime" : "border-white/20 hover:border-electric-blue"
                            )}
                        >
                            {todo.is_completed && <Check className="w-4 h-4 text-black font-bold" />}
                        </button>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={cn(
                                    "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full",
                                    todo.priority === 'High' ? 'bg-red-500/20 text-red-400 border border-red-500/20' :
                                        todo.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20' :
                                            'bg-green-500/20 text-green-400 border border-green-500/20'
                                )}>
                                    {todo.priority}
                                </span>
                                <span className="text-[10px] text-muted-foreground/50">
                                    {new Date(todo.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                            </div>
                            <p className={cn(
                                "text-base font-medium text-white transition-all truncate",
                                todo.is_completed && "line-through text-muted-foreground"
                            )}>
                                {todo.title}
                            </p>
                        </div>

                        {/* Delete Action */}
                        <button
                            onClick={async () => { await deleteTodo(todo.id) }}
                            className="p-2 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all md:opacity-0 group-hover:opacity-100"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </GlassCard>
                ))}

                {filteredTodos.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 opacity-50">
                        <div className="p-6 bg-white/5 rounded-full animate-pulse">
                            <AlertCircle className="w-12 h-12 text-muted-foreground" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-xl font-bold text-white font-funky">Zero tasks found</p>
                            <p className="text-sm text-muted-foreground">Adjust your filters or add a new goal to smash.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

function Loader2({ className }: { className?: string }) {
    return <Zap className={cn("animate-pulse", className)} />
}
