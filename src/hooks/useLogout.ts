import { signOut } from 'next-auth/react'
import { useAuthStore } from '@/store/auth'
import { useRouter } from 'next/navigation'

export function useLogout() {
  const { logout } = useAuthStore()
  const router = useRouter()

  const logoutComplete = async () => {
    try {
      // 1. Limpiar sesión de NextAuth (Google)
      await signOut({ redirect: false })
      
      // 2. Limpiar store de Zustand y localStorage
      logout()
      
      // 3. Limpiar manualmente localStorage por si acaso
      try {
        localStorage.removeItem('auth-storage')
        localStorage.removeItem('nextauth.message')
      } catch (error) {
        // Error silencioso
      }
      
      // 4. Limpiar cookies manualmente
      document.cookie = 'auth-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      document.cookie = 'next-auth.session-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      document.cookie = 'next-auth.csrf-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      
      // 5. Redirigir a login
      router.replace('/auth/login')
      
      return { success: true }
    } catch (error) {
      return { success: false, error }
    }
  }

  return { logoutComplete }
}