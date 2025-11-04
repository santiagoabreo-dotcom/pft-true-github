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
      
      const { token } = response.data;
      
      if (!token) {
        throw new Error('No se recibió token del servidor');
      }

      // Temporalmente guardamos el token para poder hacer la llamada
      const tempAuthUser = { 
        idUsuario: 0,
        nroDocumento: '',
        priNombre: email.split('@')[0],
        priApellido: '',
        mail: email,
        usuEstado: 'ACTIVO',
        id_rol: 1,
        token
      };
      setUser(tempAuthUser as any);
      
      try {
        // Usar la API de usuarios que ya tenemos configurada
        const { usuariosApi } = await import('@/lib/api');
        const usersResponse = await usuariosApi.listar();
        
        // Buscar el usuario actual por email
        const currentUser = usersResponse.data.find((u: any) => u.mail === email);
        
        if (currentUser) {
          // Guardar usuario completo con token en el store
          const authUser = {
            ...currentUser,
            token
          };
          
          setUser(authUser);
        }
      } catch (userError) {
        console.warn('Error obteniendo datos del usuario:', userError);
      }
      
      // Redirigir al dashboard
      router.push('/dashboard');
      
      return { success: true };
    } catch (error: any) {
      console.error('Error en login:', error);
      console.error('Detalles del error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      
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
    setUser, // Agregar setUser al return
    login,
    logout,
    refreshToken,
  };
}