import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from '../src/App'

// Mock localStorage
const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

describe('App', () => {
    beforeEach(() => {
        localStorageMock.getItem.mockReturnValue(null)
        localStorageMock.setItem.mockClear()
        localStorageMock.removeItem.mockClear()
        localStorageMock.clear.mockClear()
    })

    it('should render the app title and input field', () => {
        render(<App />)

        expect(screen.getByText('📝 Bolt Todo Basic')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('¿Qué necesitas hacer?')).toBeInTheDocument()
        expect(screen.getByText('➕ Agregar')).toBeInTheDocument()
    })

    it('should add a new todo when pressing Enter', async () => {
        render(<App />)

        const input = screen.getByPlaceholderText('¿Qué necesitas hacer?')
        fireEvent.change(input, { target: { value: 'Nueva tarea' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        expect(await screen.findByText('Nueva tarea')).toBeInTheDocument()
    })

    it('should add a new todo when clicking the add button', async () => {
        render(<App />)

        const input = screen.getByPlaceholderText('¿Qué necesitas hacer?')
        const addButton = screen.getByText('➕ Agregar')

        fireEvent.change(input, { target: { value: 'Tarea desde botón' } })
        fireEvent.click(addButton)

        expect(await screen.findByText('Tarea desde botón')).toBeInTheDocument()
    })

    it('should toggle todo completion when clicking checkbox', async () => {
        render(<App />)

        // Agregar una tarea
        const input = screen.getByPlaceholderText('¿Qué necesitas hacer?')
        fireEvent.change(input, { target: { value: 'Tarea para completar' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        expect(await screen.findByText('Tarea para completar')).toBeInTheDocument()

        // Marcar como completada
        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).not.toBeChecked()
        fireEvent.click(checkbox)
        expect(checkbox).toBeChecked()
    })

    it('should filter todos correctly', async () => {
        render(<App />)

        const input = screen.getByPlaceholderText('¿Qué necesitas hacer?')

        // Agregar dos tareas: Tarea 1, luego Tarea 2
        fireEvent.change(input, { target: { value: 'Tarea 1' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        fireEvent.change(input, { target: { value: 'Tarea 2' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        expect(await screen.findByText('Tarea 1')).toBeInTheDocument()
        expect(await screen.findByText('Tarea 2')).toBeInTheDocument()

        // Completar 'Tarea 1' (la segunda en la lista por el orden [T2, T1])
        const tarea1 = await screen.findByText('Tarea 1')
        const tarea1Item = tarea1.closest('li') as HTMLElement
        const tarea1Checkbox = within(tarea1Item).getByRole('checkbox')
        fireEvent.click(tarea1Checkbox)

        // Filtrar por pendientes => debería quedar 'Tarea 2'
        const activeFilter = await screen.findByText('Pendientes (1)')
        fireEvent.click(activeFilter)
        expect(await screen.findByText('Tarea 2')).toBeInTheDocument()
        expect(screen.queryByText('Tarea 1')).not.toBeInTheDocument()

        // Filtrar por completadas => debería quedar 'Tarea 1'
        const completedFilter = await screen.findByText('Completadas (1)')
        fireEvent.click(completedFilter)
        expect(await screen.findByText('Tarea 1')).toBeInTheDocument()
        expect(screen.queryByText('Tarea 2')).not.toBeInTheDocument()
    })

    it('should delete todo when clicking delete button', async () => {
        // Mock window.confirm
        window.confirm = vi.fn(() => true)

        render(<App />)

        // Agregar una tarea
        const input = screen.getByPlaceholderText('¿Qué necesitas hacer?')
        fireEvent.change(input, { target: { value: 'Tarea para eliminar' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        expect(await screen.findByText('Tarea para eliminar')).toBeInTheDocument()

        // Eliminar la tarea (el botón usa aria-label "Eliminar tarea: <texto>")
        const deleteButton = screen.getByLabelText('Eliminar tarea: Tarea para eliminar')
        fireEvent.click(deleteButton)

        // Debe volver a mostrarse el estado vacío y ya no debe estar la tarea
        expect(await screen.findByText('📝 No hay tareas para mostrar')).toBeInTheDocument()
        expect(screen.queryByText('Tarea para eliminar')).not.toBeInTheDocument()
        expect(window.confirm).toHaveBeenCalledWith('¿Estás seguro de que quieres eliminar esta tarea?')
    })

    it('should show empty state when no todos', () => {
        render(<App />)
        expect(screen.getByText('📝 No hay tareas para mostrar')).toBeInTheDocument()
        expect(screen.getByText('Agrega una nueva tarea usando el campo de arriba')).toBeInTheDocument()
    })

    it('should update todo count correctly', async () => {
        render(<App />)

        const input = screen.getByPlaceholderText('¿Qué necesitas hacer?')

        // Agregar dos tareas
        fireEvent.change(input, { target: { value: 'Tarea 1' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        fireEvent.change(input, { target: { value: 'Tarea 2' } })
        fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })

        // Contador debe mostrar "2 tareas pendientes"
        expect(await screen.findByText('2 tareas pendientes')).toBeInTheDocument()

        // Completar 'Tarea 1' (recuerda el orden: [T2, T1])
        const tarea1 = await screen.findByText('Tarea 1')
        const tarea1Item = tarea1.closest('li') as HTMLElement
        const tarea1Checkbox = within(tarea1Item).getByRole('checkbox')
        fireEvent.click(tarea1Checkbox)

        // Debe mostrar "1 tarea pendiente"
        expect(await screen.findByText('1 tarea pendiente')).toBeInTheDocument()
    })
})
