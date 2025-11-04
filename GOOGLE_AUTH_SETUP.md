# Configuración de Google OAuth

## 1. Crear proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la **Google+ API** y **Google People API**

## 2. Configurar OAuth 2.0

1. Ve a **APIs & Services** > **Credentials**
2. Haz clic en **Create Credentials** > **OAuth 2.0 Client IDs**
3. Selecciona **Web application**
4. Configura las URLs autorizadas:
   - **Authorized JavaScript origins**: `http://localhost:3000`
   - **Authorized redirect URIs**: `http://localhost:3000/api/auth/callback/google`

## 3. Configurar variables de entorno

Copia las credenciales y actualiza tu archivo `.env.local`:

```bash
# Google OAuth 2.0 Configuration
GOOGLE_CLIENT_ID=tu_client_id_aqui
GOOGLE_CLIENT_SECRET=tu_client_secret_aqui

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=un_secret_super_seguro_cambialo
```

## 4. Para producción

En producción, asegúrate de:
- Cambiar `NEXTAUTH_URL` a tu dominio real
- Agregar tu dominio a las URLs autorizadas en Google Console
- Usar un `NEXTAUTH_SECRET` generado con: `openssl rand -base64 32`

## 5. Testear la implementación

1. Ejecuta `npm run dev`
2. Ve a `/auth/login`
3. Haz clic en "Google" 
4. Debería redirigirte a Google para autenticación

## Características implementadas

✅ **Login con Google** - Botón funcional en página de login
✅ **Registro con Google** - Botón funcional en página de registro  
✅ **SessionProvider** - Manejo de sesiones con NextAuth.js
✅ **Hook personalizado** - `useGoogleAuth` para manejar la lógica
✅ **Tipos TypeScript** - Tipado correcto para NextAuth
✅ **Estados de carga** - Indicadores visuales durante autenticación