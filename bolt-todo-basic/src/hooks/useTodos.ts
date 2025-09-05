import { useState, useEffect } from 'react'
import { Todo } from '../components/TodoItem'

const STORAGE_KEY = 'bolt-todo-basic-todos'

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([])

  // Cargar todos desde localStorage al inicializar
  useEffect(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY)
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos).map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }))
        setTodos(parsedTodos)
      } catch (error) {
        console.error('Error al cargar todos desde localStorage:', error)
        setTodos([])
      }
    }
  }, [])

  // Guardar todos en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text: string) => {
    if (!text.trim()) return

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    }

    setTodos(prevTodos => [newTodo, ...prevTodos])
  }

  const toggleTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed))
  }

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted
  }
}
