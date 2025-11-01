# ASUR Frontend - Proyecto Final de Tecnicatura

Proyecto frontend para la Asociación de Sordos del Uruguay (ASUR) desarrollado como Proyecto Final de Tecnicatura en UTEC.

## 🎯 Descripción

Plataforma web simple para la gestión de eventos y comunicación de la comunidad sorda uruguaya.

## 🛠️ Tecnologías Utilizadas

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **TailwindCSS** - Framework de estilos
- **Axios** - Cliente HTTP para consumo de API
- **Zustand** - Gestión de estado global
- **NextAuth.js** - Autenticación con Google OAuth 2.0
- **ESLint + Prettier** - Herramientas de código limpio

## 🏗️ Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js 14
│   ├── layout.tsx         # Layout principal
│   └── page.tsx          # Página de inicio
├── components/            # Componentes reutilizables
│   └── Header.tsx        # Header principal
├── lib/                  # Configuraciones y utilidades
│   └── api.ts           # Configuración de Axios
├── store/               # Estado global con Zustand
│   └── auth.ts         # Store de autenticación
├── types/              # Tipos de TypeScript
│   └── index.ts       # Tipos principales
└── utils/             # Funciones auxiliares
```

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone [URL_DEL_REPO]
cd pft-asur-frontend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crear archivo `.env.local` basado en `.env.example`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
```

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

## 📋 Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Ejecutar en modo producción
- `npm run lint` - Ejecutar ESLint

## 🎨 Características Principales

### ✅ Implementado
- ✅ Configuración base de Next.js 14 con TypeScript
- ✅ Configuración de TailwindCSS
- ✅ Estructura de carpetas organizada
- ✅ Configuración de Axios para API
- ✅ Store de Zustand para estado global
- ✅ Componentes base (Header)
- ✅ Tipos TypeScript para la API

### 🚧 En Desarrollo
- 🚧 Autenticación con NextAuth.js
- 🚧 Módulos específicos de ASUR
- 🚧 Integración completa con API Spring Boot

## 🔧 Configuración de Desarrollo

### ESLint y Prettier
El proyecto incluye configuración para:
- Formateo automático de código
- Reglas de código limpio
- Integración con VS Code

### Branching Strategy
- `main` - Rama principal estable
- `feature/*` - Ramas para nuevas funcionalidades
- `fix/*` - Ramas para correcciones

## 📖 Documentación

Cada archivo incluye comentarios explicativos sobre su función y propósito. Los componentes siguen el patrón de documentación JSDoc.

## 🤝 Contribución

Este es un proyecto académico desarrollado como Proyecto Final de Tecnicatura en UTEC. Las contribuciones siguen el flujo de trabajo establecido para el desarrollo académico.

## 📞 Contacto

**Proyecto Final de Tecnicatura - UTEC 2025**
**Sistema ASUR - Asociación de Sordos del Uruguay**

---

*Desarrollado con ❤️ para la comunidad sorda uruguaya*
