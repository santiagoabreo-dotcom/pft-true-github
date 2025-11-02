// Store de autenticación con Zustand para ASUR
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Funciones para manejar cookies
const setCookie = (name: string, value: string, days: number = 7) => {
  if (typeof window !== 'undefined') {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    // Establecer cookie con más opciones para asegurar compatibilidad
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
  }
};

const deleteCookie = (name: string) => {
  if (typeof window !== 'undefined') {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;SameSite=Strict`;
  }
};

// Tipo para el usuario autenticado - coincide con User de BD
interface AuthUser {
  idUsuario: number;
  nroDocumento: string;
  priNombre: string;
  segNombre?: string;
  priApellido: string;
  segApellido?: string;
  mail: string;
  id_rol: number;
  usuEstado: string;
  token: string; // JWT token
  permissions?: string[];
}

// Store de autenticación
interface AuthStore {
  user: AuthUser | null;
  isLoggedIn: boolean;
  setUser: (user: AuthUser) => void;
  logout: () => void;
  updateUserPermissions: (permissions: string[]) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      
      setUser: (user: AuthUser) => {
        setCookie('auth-token', user.token);
        set({ 
          user, 
          isLoggedIn: true 
        });
      },
      
      logout: () => {
        deleteCookie('auth-token');
        set({ 
          user: null, 
          isLoggedIn: false 
        });
      },
      
      updateUserPermissions: (permissions: string[]) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, permissions }
          });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);

// Export para compatibilidad (deprecated - usar useAuthStore)
export const useUserStore = useAuthStore;