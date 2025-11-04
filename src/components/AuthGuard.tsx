'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { useSession, signOut } from 'next-auth/react';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { isLoggedIn, user } = useAuthStore();
  const { data: session, status } = useSession(); // Agregar sesión de NextAuth
  const router = useRouter();
  const pathname = usePathname();
  const [isChecking, setIsChecking] = useState(true);
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    // Solo verificar una vez para evitar loops
    if (hasChecked) return;
    
    const checkAuth = async () => {
      // Dar tiempo para hidratación
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Verificar autenticación en múltiples fuentes
      let hasAuth = false;
      
      // 1. Verificar estado de Zustand (JWT tradicional o Google con backend token)
      if (isLoggedIn && user && user.token) {
        hasAuth = true;
      }
      
      // 2. Verificar sesión de NextAuth SOLO si también hay token del backend
      if (status === 'authenticated' && session?.user && user?.token) {
        hasAuth = true;
      }
      
      // 3. Si hay sesión de Google pero NO hay token del backend, limpiar sesión problemática
      if (status === 'authenticated' && session?.user && !user?.token) {
        signOut({ redirect: false });
        hasAuth = false;
      }
      
      // 4. Si no hay auth en Zustand, verificar localStorage
      if (!hasAuth) {
        try {
          const authStorage = localStorage.getItem('auth-storage');
          if (authStorage) {
            const parsed = JSON.parse(authStorage);
            const storedUser = parsed?.state?.user;
            const storedIsLoggedIn = parsed?.state?.isLoggedIn;
            
            if (storedUser && storedUser.token && storedIsLoggedIn) {
              hasAuth = true;
            }
          }
        } catch (error) {
          // Error silencioso - localStorage puede no estar disponible
        }
      }
      
      // 5. Verificar cookies como último recurso
      if (!hasAuth) {
        const cookies = document.cookie.split(';');
        const authTokenCookie = cookies.find(cookie => 
          cookie.trim().startsWith('auth-token=')
        );
        
        if (authTokenCookie) {
          const token = authTokenCookie.split('=')[1];
          if (token && token !== '') {
            hasAuth = true;
          }
        }
      }
      
      setHasChecked(true);
      
      if (!hasAuth) {
        router.replace('/auth/login');
      } else {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [isLoggedIn, user, router, pathname, hasChecked, status, session]);

  // Si NextAuth aún está cargando, esperar
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  // Si aún está verificando, mostrar loading
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}