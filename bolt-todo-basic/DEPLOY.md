# 🚀 Guía de Despliegue - Bolt Todo Basic

Esta guía te llevará paso a paso para publicar tu aplicación To-Do en **Vercel** (recomendado) o **Netlify**.

## 📋 Prerrequisitos

- ✅ Proyecto construido y funcionando localmente
- ✅ Cuenta en GitHub (gratuita)
- ✅ Cuenta en Vercel o Netlify (gratuitas)

## 🎯 Opción A: Vercel (Recomendado)

### Paso 1: Preparar el Repositorio

1. **Inicializar Git** (si no está inicializado)
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Bolt Todo Basic app"
   ```

2. **Crear repositorio en GitHub**
   - Ve a [github.com](https://github.com)
   - Click en "New repository"
   - Nombre: `bolt-todo-basic`
   - Descripción: "Una aplicación de tareas simple y funcional"
   - Marca como **Público**
   - **NO** marques "Add README" (ya tienes uno)
   - Click "Create repository"

3. **Conectar repositorio local con GitHub**
   ```bash
   git remote add origin https://github.com/TU-USUARIO/bolt-todo-basic.git
   git branch -M main
   git push -u origin main
   ```

### Paso 2: Desplegar en Vercel

1. **Crear cuenta en Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Click "Sign Up"
   - Conecta con tu cuenta de GitHub

2. **Importar proyecto**
   - Click "New Project"
   - Selecciona tu repositorio `bolt-todo-basic`
   - Click "Import"

3. **Configurar proyecto**
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (por defecto)
   - **Build Command**: `npm run build` (por defecto)
   - **Output Directory**: `dist` (por defecto)
   - **Install Command**: `npm install` (por defecto)

4. **Desplegar**
   - Click "Deploy"
   - Espera 2-3 minutos
   - ¡Tu app estará disponible!

### Paso 3: Verificar Despliegue

1. **URL de producción**: `https://bolt-todo-basic.vercel.app`
2. **Verificar funcionalidades**:
   - ✅ Agregar tareas
   - ✅ Marcar como completadas
   - ✅ Filtrar tareas
   - ✅ Eliminar tareas
   - ✅ Persistencia en localStorage
   - ✅ Responsive design

### Paso 4: Configuración Adicional (Opcional)

1. **Dominio personalizado**
   - Ve a Project Settings → Domains
   - Agrega tu dominio personalizado

2. **Variables de entorno**
   - Si necesitas variables de entorno, agrégalas en Project Settings → Environment Variables

## 🌐 Opción B: Netlify

### Paso 1: Preparar Repositorio
(Sigue los mismos pasos que en Vercel)

### Paso 2: Desplegar en Netlify

1. **Crear cuenta en Netlify**
   - Ve a [netlify.com](https://netlify.com)
   - Click "Sign up"
   - Conecta con GitHub

2. **Importar proyecto**
   - Click "New site from Git"
   - Selecciona "GitHub"
   - Selecciona tu repositorio `bolt-todo-basic`

3. **Configurar build**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Base directory**: (dejar vacío)

4. **Desplegar**
   - Click "Deploy site"
   - Espera 2-3 minutos

### Paso 3: Verificar Despliegue

1. **URL de producción**: `https://bolt-todo-basic.netlify.app`
2. **Verificar funcionalidades** (igual que Vercel)

## 🔧 Opción C: StackBlitz (Desarrollo)

Si quieres compartir el proyecto en desarrollo:

1. **Subir a StackBlitz**
   - Ve a [stackblitz.com](https://stackblitz.com)
   - Click "Import from GitHub"
   - Ingresa la URL de tu repositorio
   - Click "Import"

2. **Compartir**
   - Click "Share" en la barra superior
   - Copia el link de preview
   - ⚠️ **Nota**: Este es solo para desarrollo, no para producción

## 📸 Capturas Sugeridas para Evidencias

### Para Vercel:
1. **Panel de Vercel** mostrando el proyecto desplegado
2. **Build logs** exitosos
3. **URL de producción** en el navegador
4. **App funcionando** en producción

### Para Netlify:
1. **Panel de Netlify** con el sitio desplegado
2. **Deploy logs** exitosos
3. **URL de producción** en el navegador
4. **App funcionando** en producción

## 🐛 Solución de Problemas

### Error: Build Failed
```bash
# Verificar que el build funciona localmente
npm run build

# Si hay errores, corregir y hacer commit
git add .
git commit -m "Fix build errors"
git push
```

### Error: Module Not Found
- Verifica que todas las dependencias estén en `package.json`
- Ejecuta `npm install` localmente
- Haz commit de `package-lock.json`

### Error: TypeScript Errors
```bash
# Verificar errores de TypeScript
npm run lint

# Corregir errores
npm run lint:fix
```

### Error: Tests Failing
```bash
# Ejecutar tests localmente
npm run test:run

# Corregir tests que fallen
# Hacer commit de las correcciones
```

## 📊 Monitoreo Post-Despliegue

### Vercel Analytics
1. Ve a Project Settings → Analytics
2. Habilita Vercel Analytics
3. Monitorea métricas de rendimiento

### Netlify Analytics
1. Ve a Site Settings → Analytics
2. Habilita Netlify Analytics
3. Monitorea métricas de rendimiento

## 🔄 Actualizaciones Automáticas

### Configuración Automática
- ✅ **Vercel**: Actualizaciones automáticas en cada push a `main`
- ✅ **Netlify**: Actualizaciones automáticas en cada push a `main`

### Flujo de Trabajo
```bash
# Hacer cambios
git add .
git commit -m "Add new feature"
git push origin main

# El despliegue se actualiza automáticamente
```

## 📝 Checklist Final

Antes de considerar el despliegue completo:

- ✅ App funciona localmente (`npm run dev`)
- ✅ Build funciona (`npm run build`)
- ✅ Tests pasan (`npm run test:run`)
- ✅ Linting pasa (`npm run lint`)
- ✅ Código formateado (`npm run format`)
- ✅ Repositorio en GitHub
- ✅ Despliegue exitoso en Vercel/Netlify
- ✅ URL de producción funcionando
- ✅ Todas las funcionalidades verificadas
- ✅ Responsive design verificado
- ✅ Accesibilidad verificada

## 🎉 ¡Despliegue Completado!

Una vez que tengas tu URL de producción, agrégala a:

1. **README.md** en la sección de despliegue
2. **LOG_DE_PROMPTS.md** como evidencia
3. **GUIA_DE_CAPTURAS.md** para documentar

**Ejemplo de URL final**: `https://bolt-todo-basic.vercel.app`

---

**¡Tu aplicación To-Do está ahora disponible para todo el mundo! 🌍**
