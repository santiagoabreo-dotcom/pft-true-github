// Store de autenticación con Zustand para ASUR
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Tipo para el usuario autenticado
interface AuthUser {
  id: number;
  nombre: string;
  email: string;
  idRol: number;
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
      
      setUser: (user: AuthUser) => set({ 
        user, 
        isLoggedIn: true 
      }),
      
      logout: () => set({ 
        user: null, 
        isLoggedIn: false 
      }),
      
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