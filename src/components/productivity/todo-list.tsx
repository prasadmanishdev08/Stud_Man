'use client'

import { useState } from 'react'
import { Plus, Check, Trash2, Calendar, GripVertical, AlertCircle } from 'lucide-react'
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

export function TodoList({ initialTodos }: { initialTodos: any[] }) {
    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState('Medium')

    async function handleAdd(e: React.FormEvent) {
        e.preventDefault()
        if (!title.trim()) return

        const formData = new FormData()
        formData.append('title', title)
        formData.append('priority', priority)

        await createTodo(formData)
        setTitle('')
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold font-funky text-white">Focus List</h2>
                <p className="text-muted-foreground">High-impact tasks only. Keep it clean.</p>
            </div>

            {/* Quick Add Form */}
            <GlassCard className="p-2 flex gap-2 items-center">
                <form onSubmit={handleAdd} className="flex-1 flex gap-2">
                     <Select value={priority} onValueChange={setPriority}>
                        <SelectTrigger className="w-[110px] bg-white/5 border-white/10 h-10">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10 text-white">
                            <SelectItem value="High" className="text-red-400">High</SelectItem>
                            <SelectItem value="Medium" className="text-yellow-400">Medium</SelectItem>
                            <SelectItem value="Low" className="text-green-400">Low</SelectItem>
                        </SelectContent>
                    </Select>
                    <Input 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="What needs to be done?" 
                        className="bg-transparent border-none text-lg h-10 focus-visible:ring-0 placeholder:text-muted-foreground/50"
                    />
                    <Button type="submit" size="icon" className="h-10 w-10 bg-electric-blue text-white shrink-0 hover:bg-electric-blue/90">
                        <Plus className="w-5 h-5" />
                    </Button>
                </form>
            </GlassCard>

            {/* Tasks List */}
            <div className="space-y-3">
                {initialTodos.map(todo => (
                    <div 
                        key={todo.id} 
                        className={cn(
                            "group flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5 hover:border-white/10 transition-all",
                            todo.completed && "opacity-50"
                        )}
                    >
                        {/* Priority Indicator */}
                        <div className={cn(
                            "w-1 h-8 rounded-full",
                            todo.priority === 'High' ? 'bg-red-400' :
                            todo.priority === 'Medium' ? 'bg-yellow-400' :
                            'bg-green-400'
                        )} />

                        {/* Checkbox */}
                        <form action={() => toggleTodo(todo.id, !todo.completed)}>
                            <button className={cn(
                                "w-5 h-5 rounded-full border border-white/20 flex items-center justify-center transition-colors hover:border-electric-blue",
                                todo.completed ? "bg-electric-blue border-electric-blue" : "bg-transparent"
                            )}>
                                {todo.completed && <Check className="w-3 h-3 text-white" />}
                            </button>
                        </form>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <p className={cn(
                                "text-sm font-medium text-gray-200 truncate transition-all",
                                todo.completed && "line-through text-muted-foreground"
                            )}>
                                {todo.title}
                            </p>
                            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                                {new Date(todo.created_at).toLocaleDateString()}
                            </p>
                        </div>

                        {/* Actions */}
                        {/* @ts-ignore */}
                        <form action={deleteTodo.bind(null, todo.id)}>
                            <button className="p-2 text-muted-foreground hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                ))}
                 {initialTodos.length === 0 && (
                    <div className="py-12 text-center text-muted-foreground opacity-50">
                        <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                        <p>No tasks. Stay zen.</p>
                    </div>
                 )}
            </div>
        </div>
    )
}
