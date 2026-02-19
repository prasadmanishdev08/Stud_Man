import { getTodos } from '@/actions/productivity'
import { TodoList } from '@/components/productivity/todo-list'

export default async function ProductivityPage() {
    const todos = await getTodos()

    return (
        <div className="flex-1 p-6 md:p-8 min-h-screen">
             <TodoList initialTodos={todos} />
        </div>
    )
}
