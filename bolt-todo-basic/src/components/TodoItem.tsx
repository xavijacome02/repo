import React from 'react'

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      onDelete(todo.id)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
          aria-label={`Marcar como ${todo.completed ? 'pendiente' : 'completada'}: ${todo.text}`}
        />
        <span className="todo-text">{todo.text}</span>
      </div>
      <button
        onClick={handleDelete}
        className="delete-button"
        aria-label={`Eliminar tarea: ${todo.text}`}
        title="Eliminar tarea"
      >
        🗑️
      </button>
    </div>
  )
}

export default TodoItem
