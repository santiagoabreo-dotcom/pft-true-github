// Store simple con Zustand para ASUR
import { create } from 'zustand';

// Store básico para usuario
interface UserStore {
  user: any;
  isLoggedIn: boolean;
  setUser: (user: any) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isLoggedIn: false,
  
  setUser: (user) => set({ user, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
}));