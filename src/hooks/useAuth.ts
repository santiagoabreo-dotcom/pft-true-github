// Hook para autenticación JWT
import { useAuthStore } from '@/store/auth';
import { authApi } from '@/lib/api';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { user, isLoggedIn, setUser, logout: clearUser } = useAuthStore();
  const router = useRouter();

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login({ email, password });
      const { user: userData, token } = response.data;
      
      // Guardar usuario con token en el store
      const authUser = {
        ...userData,
        token
      };
      
      setUser(authUser);
      
      // Redirigir al dashboard
      router.push('/dashboard');
      
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.message || 'Error de autenticación';
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      // Intentar logout en el servidor
      await authApi.logout();
    } catch (error) {
      // Si falla, no importa, limpiamos local de todas formas
      console.warn('Error al hacer logout en servidor:', error);
    } finally {
      // Limpiar store local
      clearUser();
      // Redirigir al login
      router.push('/auth/login');
    }
  };

  const refreshToken = async () => {
    try {
      const response = await authApi.refresh();
      const { token } = response.data;
      
      if (user) {
        setUser({ ...user, token });
      }
      
      return true;
    } catch (error) {
      // Token no se puede refrescar, logout
      logout();
      return false;
    }
  };

  return {
    user,
    isLoggedIn,
    login,
    logout,
    refreshToken,
  };
}