# ASUR - Frontend# ASUR Frontend - Proyecto Final de Tecnicatura



Sistema de gestión para la Asociación de Sordos del Uruguay (ASUR).Proyecto frontend para la Asociación de Sordos del Uruguay (ASUR) desarrollado como Proyecto Final de Tecnicatura en UTEC.



## 🚀 Tecnologías## 🎯 Descripción



- **Next.js 15** con App RouterPlataforma web simple para la gestión de eventos y comunicación de la comunidad sorda uruguaya.

- **React 19** 

- **TypeScript**## 🛠️ Tecnologías Utilizadas

- **Tailwind CSS**

- **Zustand** (State Management)- **Next.js 14** - Framework React con App Router

- **Font Awesome** (Iconos)- **TypeScript** - Tipado estático

- **PostgreSQL** (Base de datos - Backend)- **TailwindCSS** - Framework de estilos

- **Axios** - Cliente HTTP para consumo de API

## 📁 Estructura del Proyecto- **Zustand** - Gestión de estado global

- **NextAuth.js** - Autenticación con Google OAuth 2.0

```- **ESLint + Prettier** - Herramientas de código limpio

src/

├── app/                    # App Router de Next.js## 🏗️ Estructura del Proyecto

│   ├── auth/              # Páginas de autenticación

│   │   └── login/         # Login de usuarios```

│   ├── dashboard/         # Panel principalsrc/

│   ├── usuarios/          # Gestión de usuarios├── app/                    # App Router de Next.js 14

│   └── page.tsx           # Landing page de ASUR│   ├── layout.tsx         # Layout principal

├── components/            # Componentes reutilizables│   └── page.tsx          # Página de inicio

│   ├── crud/              # Componentes ABM genéricos├── components/            # Componentes reutilizables

│   │   ├── ABMManager.tsx # Manager principal ABM│   └── Header.tsx        # Header principal

│   │   ├── DataTable.tsx  # Tabla de datos├── lib/                  # Configuraciones y utilidades

│   │   └── Pagination.tsx # Paginación│   └── api.ts           # Configuración de Axios

│   ├── AsurLogo.tsx       # Logo SVG de ASUR├── store/               # Estado global con Zustand

│   ├── AuthGuard.tsx      # Protección de rutas│   └── auth.ts         # Store de autenticación

│   ├── LayoutClient.tsx   # Layout del cliente├── types/              # Tipos de TypeScript

│   ├── Navbar.tsx         # Barra de navegación│   └── index.ts       # Tipos principales

│   └── Sidebar.tsx        # Barra lateral└── utils/             # Funciones auxiliares

├── hooks/                 # Custom hooks```

│   └── useABM.ts          # Hook para ABM genérico

├── lib/                   # Utilidades y configuración## 🚀 Instalación y Configuración

│   └── api.ts             # Cliente API

├── store/                 # Estado global### 1. Clonar el repositorio

│   └── auth.ts            # Estado de autenticación```bash

├── types/                 # Definiciones TypeScriptgit clone [URL_DEL_REPO]

│   ├── index.ts           # Tipos principalescd pft-asur-frontend

│   └── abm.ts             # Tipos para ABM```

└── middleware.ts          # Middleware de Next.js

```### 2. Instalar dependencias

```bash

## 🔧 Instalación y Configuraciónnpm install

```

### Prerrequisitos

- Node.js 18+### 3. Configurar variables de entorno

- npm o yarnCrear archivo `.env.local` basado en `.env.example`:

- Backend ASUR ejecutándose en localhost:8080```env

NEXT_PUBLIC_API_URL=http://localhost:8080/api

### InstalaciónGOOGLE_CLIENT_ID=your_google_client_id_here

GOOGLE_CLIENT_SECRET=your_google_client_secret_here

1. **Clonar el repositorio**NEXTAUTH_URL=http://localhost:3000

   ```bashNEXTAUTH_SECRET=your_nextauth_secret_here

   git clone <url-del-repositorio>```

   cd pft-true-frontend

   ```### 4. Ejecutar en desarrollo

```bash

2. **Instalar dependencias**npm run dev

   ```bash```

   npm install

   ```## 📋 Scripts Disponibles



3. **Configurar variables de entorno**- `npm run dev` - Ejecutar en modo desarrollo

   ```bash- `npm run build` - Construir para producción

   cp .env.example .env.local- `npm run start` - Ejecutar en modo producción

   ```- `npm run lint` - Ejecutar ESLint



4. **Ejecutar en desarrollo**## 🎨 Características Principales

   ```bash

   npm run dev### ✅ Implementado

   ```- ✅ Configuración base de Next.js 14 con TypeScript

- ✅ Configuración de TailwindCSS

5. **Abrir en navegador**- ✅ Estructura de carpetas organizada

   ```- ✅ Configuración de Axios para API

   http://localhost:3000- ✅ Store de Zustand para estado global

   ```- ✅ Componentes base (Header)

- ✅ Tipos TypeScript para la API

## 🔐 Autenticación

### 🚧 En Desarrollo

### Credenciales de prueba- 🚧 Autenticación con NextAuth.js

- **Usuario:** admin@true.com.uy- 🚧 Módulos específicos de ASUR

- **Contraseña:** admin123- 🚧 Integración completa con API Spring Boot



### Flujo de autenticación## 🔧 Configuración de Desarrollo

1. Login con JWT Bearer tokens

2. Protección de rutas con middleware### ESLint y Prettier

3. Estado persistente con Zustand + cookiesEl proyecto incluye configuración para:

4. Interceptores axios para manejo automático de tokens- Formateo automático de código

- Reglas de código limpio

## 📊 Módulos Implementados- Integración con VS Code



### ✅ Sistema de Autenticación### Branching Strategy

- Login con JWT- `main` - Rama principal estable

- Protección de rutas- `feature/*` - Ramas para nuevas funcionalidades

- Manejo de sesión- `fix/*` - Ramas para correcciones

- Logout automático

## 📖 Documentación

### ✅ Gestión de Usuarios

- ABM completo de usuariosCada archivo incluye comentarios explicativos sobre su función y propósito. Los componentes siguen el patrón de documentación JSDoc.

- Campos: documento, nombres, apellidos, email, etc.

- Integración con API PostgreSQL## 🤝 Contribución

- Validaciones y búsqueda

Este es un proyecto académico desarrollado como Proyecto Final de Tecnicatura en UTEC. Las contribuciones siguen el flujo de trabajo establecido para el desarrollo académico.

### ✅ Dashboard

- Panel principal con métricas## 📞 Contacto

- Navegación rápida

- Información del usuario logueado**Proyecto Final de Tecnicatura - UTEC 2025**

**Sistema ASUR - Asociación de Sordos del Uruguay**

### ✅ Landing Page

- Página de bienvenida de ASUR---

- Logo SVG personalizable

- Información institucional*Desarrollado con ❤️ para la comunidad sorda uruguaya*

- Acceso directo al sistema

## 🎨 Componentes Principales

### ABMManager
Componente genérico para operaciones CRUD:
- Tabla con paginación y búsqueda
- Formularios modales
- Validaciones automáticas
- Acciones personalizables

### DataTable
Tabla avanzada con:
- Ordenamiento por columnas
- Búsqueda en tiempo real
- Paginación
- Acciones por fila
- Renderizado personalizado

### AuthGuard
Protección de rutas:
- Verificación de autenticación
- Redirección automática
- Loading states
- Manejo de errores

## 🔗 API Integration

### Base URL
```
http://localhost:8080/api
```

### Endpoints principales
- `POST /auth/login` - Autenticación
- `GET /usuarios` - Listar usuarios
- `POST /usuarios` - Crear usuario
- `PUT /usuarios/{id}` - Actualizar usuario
- `DELETE /usuarios/{id}` - Eliminar usuario

### Manejo de errores
- Interceptores automáticos
- Refresh token (si disponible)
- Logout en caso de 401
- Mensajes de error usuario-friendly

## 🎯 Roadmap

### 🔄 En desarrollo
- [ ] Módulo de Perfiles
- [ ] Módulo de Actividades
- [ ] Módulo de Espacios

### 📋 Próximas features
- [ ] Reportes y estadísticas
- [ ] Notificaciones en tiempo real
- [ ] Exportación de datos
- [ ] Configuración de permisos granular

## 🚦 Scripts disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar en producción
npm start

# Linting
npm run lint

# Type checking
npm run type-check
```

## 🌳 Flujo de trabajo Git

### Ramas principales
- `main` - Rama principal (producción)
- `desarrollo` - Rama de desarrollo
- `feature/*` - Ramas de características

### Commits
Formato de commits siguiendo convenciones:
```
feat: nueva funcionalidad
fix: corrección de bug
chore: tareas de mantenimiento
docs: documentación
style: cambios de estilo
refactor: refactorización
```

## 👥 Contribuidores

- **Santiago Abreo** - Desarrollo principal y arquitectura
- **Mario Principe** - Componentes ABM
- **Carlos Bordolli** - Backend integration

## 📄 Licencia

Este proyecto es para uso interno de ASUR (Asociación de Sordos del Uruguay).

---

**Última actualización:** Noviembre 2025