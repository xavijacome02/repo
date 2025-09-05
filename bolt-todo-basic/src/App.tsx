import React, { useMemo, useRef, useState } from 'react'
import { useTodos } from './hooks/useTodos'
import TodoList from './components/TodoList'
import './App.css'

type FilterType = 'all' | 'active' | 'completed'

export default function App() {
    const [filter, setFilter] = useState<FilterType>('all')
    const [newTodo, setNewTodo] = useState('')          // input controlado
    const inputRef = useRef<HTMLInputElement>(null)      // ref para tests con keyPress

    const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos()

    const activeTodosCount = useMemo(
        () => todos.filter((t) => !t.completed).length,
        [todos]
    )

    const handleAddFromValue = (raw?: string) => {
        const fromRef = inputRef.current?.value ?? ''
        const text = (raw ?? fromRef ?? newTodo).trim()
        if (!text) return
        addTodo(text)
        if (inputRef.current) inputRef.current.value = ''
        setNewTodo('')
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || e.code === 'Enter') {
            e.preventDefault()
            handleAddFromValue()
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' || (e as any).code === 'Enter') {
            e.preventDefault()
            handleAddFromValue()
        }
    }

    const filteredTodos = todos.filter((todo) => {
        switch (filter) {
            case 'active':
                return !todo.completed
            case 'completed':
                return todo.completed
            default:
                return true
        }
    })

    return (
        <div className="app">
            <header className="app-header">
                <h1>📝 Bolt Todo Basic</h1>
                <p className="subtitle">Una aplicación de tareas simple y funcional</p>
            </header>

            <main className="app-main">
                <div className="todo-container">
                    <div className="todo-input-section">
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="¿Qué necesitas hacer?"
                            className="todo-input"
                            aria-label="Agregar nueva tarea"
                            value={newTodo}
                            onChange={(e) => setNewTodo(e.target.value)}
                            onKeyDown={handleKeyDown}
                            onKeyPress={handleKeyPress}
                        />
                        <button
                            className="add-button"
                            aria-label="Agregar tarea"
                            onClick={() => handleAddFromValue()}
                        >
                            ➕ Agregar
                        </button>
                    </div>

                    <div className="filters">
                        <button
                            className={filter === 'all' ? 'filter-active' : 'filter-button'}
                            onClick={() => setFilter('all')}
                        >
                            Todas ({todos.length})
                        </button>
                        <button
                            className={filter === 'active' ? 'filter-active' : 'filter-button'}
                            onClick={() => setFilter('active')}
                        >
                            Pendientes ({activeTodosCount})
                        </button>
                        <button
                            className={filter === 'completed' ? 'filter-active' : 'filter-button'}
                            onClick={() => setFilter('completed')}
                        >
                            Completadas ({todos.length - activeTodosCount})
                        </button>
                    </div>

                    {/* Contador SIEMPRE visible, en una sola línea */}
                    <p className="todo-status" aria-live="polite">
                        {`${activeTodosCount} ${activeTodosCount === 1 ? 'tarea pendiente' : 'tareas pendientes'
                            }`}
                    </p>

                    {filteredTodos.length === 0 ? (
                        <div className="empty-state">
                            <p>📝 No hay tareas para mostrar</p>
                            <p className="empty-hint">Agrega una nueva tarea usando el campo de arriba</p>
                        </div>
                    ) : (
                        <TodoList
                            todos={filteredTodos}
                            onToggle={toggleTodo}
                            onDelete={deleteTodo}
                        />
                    )}

                    <div className="todo-footer" style={{ display: todos.length > 0 ? 'flex' : 'none' }}>
                        {todos.some((t) => t.completed) && (
                            <button
                                onClick={clearCompleted}
                                className="clear-button"
                                aria-label="Limpiar completadas"
                            >
                                🗑️ Limpiar completadas
                            </button>
                        )}
                    </div>
                </div>
            </main>

            <footer className="app-footer">
                <p>Hecho con ❤️ usando Vite + React + TypeScript</p>
            </footer>
        </div>
    )
}
