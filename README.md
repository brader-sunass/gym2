# 🏋️ Gym Tracker - Aplicación de Registro de Entrenamientos

Una aplicación web moderna e interactiva para registrar y visualizar el progreso de tus entrenamientos en el gimnasio.

## ✨ Características

### 📅 Vista Principal - Calendario
- Calendario mensual interactivo como elemento principal
- Navegación fluida entre meses
- Indicadores visuales para días con entrenamientos registrados
- Diseño responsive y adaptable

### 📝 Registro de Entrenamiento
- Selección de día mediante click en el calendario
- Agregar múltiples ejercicios por sesión
- Para cada ejercicio:
  - Nombre del ejercicio
  - Número de series
  - Repeticiones por serie
  - Peso utilizado (kg)

### 📊 Visualización de Datos
- Vista compacta de entrenamientos en el calendario
- Detalles completos del entrenamiento al hacer click
- Estadísticas resumidas (series totales, repeticiones, peso)
- Edición y eliminación de entrenamientos

### 💾 Persistencia de Datos
- Almacenamiento local usando localStorage
- Los datos persisten entre sesiones del navegador

## 🛠️ Stack Tecnológico

- **React 18** - Framework de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos y diseño
- **Lucide React** - Iconografía moderna
- **date-fns** - Utilidades de fechas

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ instalado
- npm o yarn

### Pasos de instalación

1. **Instalar dependencias**
```bash
npm install
```

2. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

3. **Abrir en el navegador**
- La aplicación estará disponible en `http://localhost:5173`

### Comandos disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 📱 Uso de la Aplicación

1. **Seleccionar un día**: Haz click en cualquier día del calendario
2. **Agregar ejercicios**: 
   - Completa el nombre del ejercicio
   - Ingresa series, repeticiones y peso
   - Usa el botón "+" para agregar más ejercicios
3. **Guardar**: Click en "Guardar entrenamiento"
4. **Ver detalles**: Click en días con entrenamientos (marcados con ícono)
5. **Editar/Eliminar**: Usa los botones en la vista de detalles

## 🎨 Diseño

- **Interfaz elegante y moderna** con esquema de colores profesional
- **Diseño minimalista** que prioriza la usabilidad
- **Totalmente responsive** - funciona en móviles, tablets y desktop
- **Tipografía clara** y legible
- **Iconografía coherente** usando Lucide Icons

## 📂 Estructura del Proyecto

```
gym-tracker/
├── src/
│   ├── components/
│   │   ├── ui/           # Componentes UI base
│   │   ├── Calendar.tsx  # Componente del calendario
│   │   ├── WorkoutForm.tsx    # Formulario de ejercicios
│   │   └── WorkoutDetails.tsx # Vista de detalles
│   ├── hooks/
│   │   └── useWorkouts.ts     # Hook para gestión de datos
│   ├── lib/
│   │   └── utils.ts           # Utilidades
│   ├── types/
│   │   └── index.ts           # Definiciones de tipos
│   ├── App.tsx                # Componente principal
│   ├── main.tsx               # Entry point
│   └── index.css              # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🔒 Privacidad

Todos los datos se almacenan localmente en tu navegador. No se envía información a servidores externos.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

Desarrollado con ❤️ para entusiastas del fitness
