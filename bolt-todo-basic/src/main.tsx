import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './App.css'

class ErrorBoundary extends React.Component<
    { children: React.ReactNode },
    { hasError: boolean; message?: string }
> {
    constructor(props: any) {
        super(props)
        this.state = { hasError: false }
    }
    static getDerivedStateFromError(err: any) {
        return { hasError: true, message: String(err?.message || err) }
    }
    componentDidCatch(err: any) {
        console.error('Error renderizando la app:', err)
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: 16, color: '#fff', fontFamily: 'system-ui' }}>
                    <h2>Ocurrió un error renderizando la App</h2>
                    <pre>{this.state.message}</pre>
                    <p>Revisa la consola del navegador para más detalles.</p>
                </div>
            )
        }
        return this.props.children
    }
}

const rootEl = document.getElementById('root')
if (!rootEl) {
    const msg = 'No se encontró el elemento #root en index.html'
    console.error(msg)
    const warn = document.createElement('pre')
    warn.textContent = msg
    document.body.appendChild(warn)
} else {
    ReactDOM.createRoot(rootEl).render(
        <React.StrictMode>
            <ErrorBoundary>
                <App />
            </ErrorBoundary>
        </React.StrictMode>
    )
}
