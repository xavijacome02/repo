
import type { Todo } from './TodoItem' // Si tu tipo está aquí. Si no, ajusta el import.

type Props = {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export default function TodoList({ todos, onToggle, onDelete }: Props) {
  const handleDelete = (id: string) => {
    const ok = window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')
    if (ok) onDelete(id)
  }

  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <li key={t.id} className="todo-item">
          <label>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => onToggle(t.id)}
            />
            <span className={t.completed ? 'done' : ''}>{t.text}</span>
          </label>
          <button
            onClick={() => handleDelete(t.id)}
            aria-label={`Eliminar tarea: ${t.text}`}  // <-- EXACTO para tu test
            title="Eliminar"
          >
            🗑️
          </button>
        </li>
      ))}
    </ul>
  )
}
