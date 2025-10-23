# Agenda SUNASS

Sistema de gestión de tareas con calendario interactivo y autenticación segura para SUNASS.

## 🎯 Características

### Sistema de Autenticación
- ✅ Autenticación local con credenciales (usuario y contraseña)
- ✅ Validación de credenciales antes de acceder
- ✅ Gestión de sesión de usuario activa
- ✅ Persistencia de sesión en localStorage

### Módulo de Agenda
- 📅 **Calendario Mensual Interactivo**: Navegación fluida entre meses
- 📝 **Gestión de Tareas**: Agregar, editar y eliminar tareas
- 👁️ **Visualización Clara**: Indicadores visuales de días con tareas
- 🎨 **Diseño Elegante**: Interfaz moderna y profesional
- 📱 **Responsive**: Adaptable a diferentes dispositivos

### Funcionalidades de Tareas
- **Nombre de la tarea**: Campo descriptivo
- **Fecha de ejecución**: Selector de fecha
- **Actor/Responsable**: Asignación de responsable
- **Edición y eliminación**: Gestión completa de tareas

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn

### Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar servidor de desarrollo:
```bash
npm run dev
```

3. Abrir navegador en `http://localhost:5173`

## 🔐 Credenciales de Acceso

Para acceder al sistema, utiliza una de las siguientes credenciales:

| Usuario | Contraseña |
|---------|------------|
| admin   | admin123   |
| sunass  | sunass2024 |

## 📖 Guía de Uso

### 1. Inicio de Sesión
- Ingresa tu usuario y contraseña en la pantalla de login
- El sistema validará tus credenciales
- Una vez autenticado, accederás al calendario

### 2. Navegación del Calendario
- Usa las flechas para navegar entre meses
- Los días con tareas tienen un indicador visual (punto azul)
- El día actual está resaltado con un borde azul

### 3. Agregar Tarea
- Haz clic en cualquier día del calendario
- Se abrirá un modal para crear una nueva tarea
- Completa los campos:
  - **Nombre de la tarea**: Descripción de la actividad
  - **Fecha de ejecución**: Fecha programada
  - **Actor/Responsable**: Persona asignada
- Haz clic en "Guardar"

### 4. Ver Tareas del Día
- Selecciona un día en el calendario
- Las tareas del día aparecerán en el panel lateral
- Puedes ver todos los detalles de cada tarea

### 5. Editar Tarea
- En la lista de tareas, haz clic en el icono de edición (lápiz)
- Modifica los campos necesarios
- Guarda los cambios

### 6. Eliminar Tarea
- En la lista de tareas, haz clic en el icono de eliminación (papelera)
- Confirma la eliminación
- La tarea será removida del sistema

### 7. Cerrar Sesión
- Haz clic en el botón "Salir" en la esquina superior derecha
- Tu sesión se cerrará de forma segura

## 🛠️ Stack Tecnológico

- **React 18**: Framework de UI moderno
- **TypeScript**: Tipado estático para mayor seguridad
- **Vite**: Build tool rápido y eficiente
- **Tailwind CSS**: Framework CSS utility-first
- **date-fns**: Librería moderna para manejo de fechas
- **Lucide React**: Iconos elegantes y consistentes

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Login.tsx              # Componente de autenticación
│   ├── AgendaCalendar.tsx     # Calendario mensual interactivo
│   ├── TaskModal.tsx          # Modal para agregar/editar tareas
│   └── TaskList.tsx           # Lista de tareas del día
├── hooks/
│   ├── useAuth.ts             # Hook de autenticación
│   └── useTasks.ts            # Hook de gestión de tareas
├── types/
│   └── agenda.ts              # Definiciones de tipos
├── App.tsx                    # Componente principal
└── main.tsx                   # Punto de entrada
```

## 💾 Persistencia de Datos

La aplicación utiliza **localStorage** del navegador para:
- Mantener la sesión activa del usuario
- Almacenar todas las tareas creadas
- Persistir datos entre sesiones

**Nota**: Los datos se almacenan localmente en el navegador. No se pierden al cerrar la pestaña, pero sí al limpiar el caché del navegador.

## 🏗️ Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en el directorio `dist/`.

## 📝 Licencia

MIT

---

Desarrollado para **SUNASS** - Sistema de Gestión de Tareas
