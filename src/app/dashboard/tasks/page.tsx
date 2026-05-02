import { getTodos } from '@/actions/productivity'
import { TodoList } from '@/components/productivity/todo-list'
import { PageTransition } from '@/components/page-transition'

export default async function TasksPage() {
    const todos = await getTodos()

    return (
        <PageTransition className="flex-1 p-6 md:p-8 min-h-screen">
            <div className="flex flex-col gap-2 mb-8 text-center md:text-left">
                <h1 className="text-4xl font-bold text-white font-funky tracking-tight">teXsus</h1>
                <p className="text-muted-foreground">Manage your high-impact tasks and career momentum.</p>
            </div>

            <TodoList initialTodos={todos} />
        </PageTransition>
    )
}
