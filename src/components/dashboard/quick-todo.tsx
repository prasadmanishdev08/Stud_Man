"use client"

import { useState, useOptimistic, useTransition } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, Plus, Trash2, Loader2, ArrowRight } from "lucide-react"
import { toggleTodo, createTodo, deleteTodo } from "@/actions/productivity"
import Link from "next/link"

export function QuickTodo({ initialTodos }: { initialTodos: any[] }) {
    const [isPending, startTransition] = useTransition()
    const [newTodoTitle, setNewTodoTitle] = useState("")
    const [addingTask, setAddingTask] = useState(false)

    // Use optimistic updates for a snappy UI
    const [optimisticTodos, addOptimisticTodo] = useOptimistic(
        initialTodos,
        (state, { action, todo }: { action: 'toggle' | 'add' | 'delete', todo: any }) => {
            if (action === 'toggle') {
                return state.map(t => t.id === todo.id ? { ...t, is_completed: !t.is_completed } : t)
            }
            if (action === 'add') {
                return [todo, ...state]
            }
            if (action === 'delete') {
                return state.filter(t => t.id !== todo.id)
            }
            return state
        }
    )

    async function handleToggle(id: string, completed: boolean) {
        startTransition(async () => {
            addOptimisticTodo({ action: 'toggle', todo: { id } })
            await toggleTodo(id, !completed)
        })
    }

    async function handleAdd(e: React.FormEvent) {
        e.preventDefault()
        if (!newTodoTitle.trim()) return

        const tempId = Math.random().toString()
        setAddingTask(true)

        startTransition(async () => {
            addOptimisticTodo({
                action: 'add',
                todo: { id: tempId, title: newTodoTitle, is_completed: false, created_at: new Date().toISOString() }
            })
            const formData = new FormData()
            formData.append('title', newTodoTitle)
            formData.append('priority', 'Medium')
            await createTodo(formData)
            setNewTodoTitle("")
            setAddingTask(false)
        })
    }

    async function handleDelete(id: string) {
        startTransition(async () => {
            addOptimisticTodo({ action: 'delete', todo: { id } })
            await deleteTodo(id)
        })
    }

    return (
        <GlassCard className="md:col-span-6 p-6 flex flex-col h-full bg-white/5 border-white/10" variant="glow">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    WorkStack <span className="text-xs bg-electric-blue/20 text-electric-blue px-2 py-0.5 rounded-full font-bold">{optimisticTodos.filter(t => !t.is_completed).length} Pending</span>
                </h3>
                <Link href="/dashboard/tasks" className="text-xs text-muted-foreground hover:text-white transition-colors flex items-center gap-1">
                    View All <ArrowRight className="w-3 h-3" />
                </Link>
            </div>

            <form onSubmit={handleAdd} className="relative mb-6">
                <input
                    type="text"
                    placeholder="Add a high-impact task..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-electric-blue/50 transition-all pr-12"
                    value={newTodoTitle}
                    onChange={(e) => setNewTodoTitle(e.target.value)}
                    disabled={addingTask}
                />
                <button
                    type="submit"
                    className="absolute right-2 top-2 p-1.5 bg-electric-blue text-white rounded-lg hover:bg-electric-blue/80 transition-all disabled:opacity-50"
                    disabled={!newTodoTitle.trim() || addingTask}
                >
                    {addingTask ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                </button>
            </form>

            <div className="flex-1 space-y-3 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                {optimisticTodos.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center opacity-50">
                        <div className="p-4 bg-white/5 rounded-full mb-4">
                            <CheckCircle2 className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground">No tasks today. Add some hustle!</p>
                    </div>
                ) : (
                    optimisticTodos.slice(0, 6).map((todo) => (
                        <div
                            key={todo.id}
                            className={`flex items-center justify-between p-3 rounded-xl border transition-all ${todo.is_completed ? 'bg-white/2 border-transparent opacity-50' : 'bg-white/5 border-white/5 hover:border-white/10'
                                }`}
                        >
                            <div className="flex items-center gap-3 overflow-hidden">
                                <button
                                    onClick={() => handleToggle(todo.id, todo.is_completed)}
                                    className={`flex-shrink-0 transition-colors ${todo.is_completed ? 'text-fresh-lime' : 'text-muted-foreground hover:text-white'}`}
                                >
                                    {todo.is_completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                </button>
                                <span className={`text-sm font-medium truncate ${todo.is_completed ? 'line-through text-muted-foreground' : 'text-white'}`}>
                                    {todo.title}
                                </span>
                            </div>
                            <button
                                onClick={() => handleDelete(todo.id)}
                                className="p-1 text-muted-foreground hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 md:opacity-100"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))
                )}
            </div>

            <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}</style>
        </GlassCard>
    )
}
