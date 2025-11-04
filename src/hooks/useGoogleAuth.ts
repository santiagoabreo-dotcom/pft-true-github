import { useSession, signIn, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/auth'
import { authenticateGoogleUser, GoogleAuthRequest } from '@/lib/googleAuth'
import { useEffect, useState } from 'react'

export function useGoogleAuth() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { setUser, logout } = useAuthStore()
  const [isAuthenticating, setIsAuthenticating] = useState(false)
  const [hasProcessedSession, setHasProcessedSession] = useState(false)

  // Reset state cuando no hay sesión
  useEffect(() => {
    if (status === 'unauthenticated') {
      setHasProcessedSession(false)
      setIsAuthenticating(false)
    }
  }, [status])

  useEffect(() => {
    // Solo procesar cuando esté autenticado con Google y no se haya procesado ya
    if (status === 'authenticated' && session && !isAuthenticating && !hasProcessedSession) {
      const hasGoogleId = session.user?.email && session.user?.name
      
      if (hasGoogleId) {
        setIsAuthenticating(true)
        setHasProcessedSession(true) // Marcar como procesado
        
        const handleGoogleAuthSuccess = async () => {
          try {
            // Crear datos para enviar al backend
            const googleData: GoogleAuthRequest = {
              email: session.user?.email || '',
              name: session.user?.name || '',
              googleId: session.user?.email || '',
              picture: session.user?.image || ''
            }
            
            try {
              // Intentar autenticar con el backend
              const backendResponse = await authenticateGoogleUser(googleData)
              
              // Crear usuario con estructura del sistema
              const authenticatedUser = {
                idUsuario: backendResponse.user.idUsuario,
                nroDocumento: '',
                priNombre: backendResponse.user.priNombre,
                priApellido: backendResponse.user.priApellido,
                mail: backendResponse.user.email,
                usuEstado: backendResponse.user.usuEstado,
                id_rol: backendResponse.user.idRol,
                token: backendResponse.token,
              }

              // Guardar usuario autenticado en el store
              setUser(authenticatedUser)
              
              // Redirigir al dashboard
              router.push('/dashboard')
              
            } catch (error: any) {
              // Si hay error, limpiar sesión de Google y mostrar error
              await signOut({ redirect: false })
              logout()
              setHasProcessedSession(false)
              
              // Redirigir a login con mensaje de error
              router.push('/auth/login?error=backend-auth-failed')
            } finally {
              setIsAuthenticating(false)
            }
          } catch (error: any) {
            setIsAuthenticating(false)
            setHasProcessedSession(false)
          }
        }

        // Llamar la función async
        handleGoogleAuthSuccess()
      }
    }
  }, [status, session?.user?.email, hasProcessedSession, isAuthenticating, setUser, logout, router])

  const signInWithGoogle = async () => {
    try {
      // Reset states antes de iniciar
      setHasProcessedSession(false)
      
      const result = await signIn('google', { 
        redirect: false,
        callbackUrl: '/dashboard' 
      })
      
      if (result?.error) {
        return { success: false, error: result.error }
      }
      
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Error de conexión' }
    }
  }

  const signOutGoogle = async () => {
    try {
      // Limpiar sesión de NextAuth
      await signOut({ redirect: false })
      // Limpiar estado local
      logout()
      setHasProcessedSession(false)
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Error al cerrar sesión' }
    }
  }

  return {
    session,
    status,
    signInWithGoogle,
    signOutGoogle,
    isLoading: status === 'loading' || isAuthenticating,
    isAuthenticated: status === 'authenticated'
  }
}