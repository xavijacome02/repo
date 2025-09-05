# 📝 Bolt Todo Basic

Una aplicación de tareas simple y funcional construida con **Vite + React + TypeScript**.

## ✨ Características

- ✅ **Crear tareas** con validación de entrada
- ✅ **Marcar como completada/no completada** con checkbox
- ✅ **Filtrar tareas** (todas/pendientes/completadas)
- ✅ **Eliminar tareas** con confirmación
- ✅ **Contador de pendientes** en tiempo real
- ✅ **Persistencia en localStorage** automática
- ✅ **UI responsive** y accesible
- ✅ **Atajo Enter** para agregar tareas
- ✅ **Confirmación al borrar** tareas
- ✅ **Modo oscuro** automático
- ✅ **Tests unitarios** con Vitest + Testing Library

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repo-url>
   cd bolt-todo-basic
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:5173`

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Previsualizar build de producción**
   ```bash
   npm run preview
   ```

## 🧪 Testing

### Ejecutar tests
```bash
# Ejecutar tests en modo watch
npm test

# Ejecutar tests una sola vez
npm run test:run

# Ejecutar tests con UI
npm run test:ui
```

### Tests incluidos
- ✅ Renderizado inicial de la app
- ✅ Agregar tareas (Enter y botón)
- ✅ Marcar tareas como completadas
- ✅ Filtrar tareas por estado
- ✅ Eliminar tareas con confirmación
- ✅ Estado vacío
- ✅ Contador de tareas pendientes

## 🛠️ Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Construye para producción |
| `npm run preview` | Previsualiza build de producción |
| `npm test` | Ejecuta tests en modo watch |
| `npm run test:run` | Ejecuta tests una sola vez |
| `npm run test:ui` | Ejecuta tests con interfaz gráfica |
| `npm run lint` | Ejecuta ESLint |
| `npm run lint:fix` | Ejecuta ESLint y corrige errores |
| `npm run format` | Formatea código con Prettier |
| `npm run format:check` | Verifica formato de código |

## 📁 Estructura del Proyecto

```
bolt-todo-basic/
├── src/
│   ├── components/
│   │   ├── TodoItem.tsx      # Componente individual de tarea
│   │   └── TodoList.tsx      # Lista de tareas
│   ├── hooks/
│   │   └── useTodos.ts       # Hook personalizado con localStorage
│   ├── App.tsx               # Componente principal
│   ├── main.tsx              # Punto de entrada
│   └── styles.css            # Estilos globales
├── tests/
│   ├── App.test.tsx          # Tests de la aplicación
│   └── setup.ts              # Configuración de tests
├── public/                   # Archivos estáticos
├── package.json              # Dependencias y scripts
├── tsconfig.json             # Configuración TypeScript
├── vite.config.ts            # Configuración Vite
├── .eslintrc.cjs             # Configuración ESLint
├── .prettierrc.json          # Configuración Prettier
├── README.md                 # Este archivo
├── DEPLOY.md                 # Guía de despliegue
├── LOG_DE_PROMPTS.md         # Registro de prompts
└── GUIA_DE_CAPTURAS.md       # Guía de capturas
```

## 🎨 Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Vitest** - Framework de testing
- **Testing Library** - Utilidades de testing
- **ESLint** - Linter de código
- **Prettier** - Formateador de código
- **CSS3** - Estilos (sin frameworks)

## ♿ Accesibilidad

La aplicación cumple con estándares de accesibilidad:

- ✅ **Semántica HTML** correcta
- ✅ **Labels** descriptivos en inputs
- ✅ **Focus visible** mejorado
- ✅ **ARIA labels** en botones
- ✅ **Navegación por teclado** completa
- ✅ **Contraste** adecuado
- ✅ **Modo oscuro** automático
- ✅ **Movimiento reducido** para usuarios sensibles

## 📱 Responsive Design

- ✅ **Mobile First** approach
- ✅ **Breakpoints**: 480px, 768px, 1024px
- ✅ **Flexbox** para layouts
- ✅ **Grid** para componentes complejos
- ✅ **Touch-friendly** en móviles

## 🔧 Configuración de Desarrollo

### ESLint
Configurado con reglas estrictas para TypeScript y React:
- Reglas recomendadas de TypeScript
- Reglas de React Hooks
- Detección de componentes no exportados

### Prettier
Configuración consistente:
- Sin punto y coma
- Comillas simples
- 2 espacios de indentación
- Líneas de máximo 80 caracteres

### TypeScript
Configuración estricta:
- `strict: true`
- Detección de variables no utilizadas
- Verificación de casos de switch

## 📄 Licencia

MIT License - Ver archivo [LICENSE](LICENSE) para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o problemas:

1. Revisa la [documentación de despliegue](DEPLOY.md)
2. Consulta el [registro de prompts](LOG_DE_PROMPTS.md)
3. Abre un [issue](https://github.com/tu-usuario/bolt-todo-basic/issues)

---

**Desarrollado con ❤️ usando Vite + React + TypeScript**
