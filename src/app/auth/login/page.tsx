// Página de login para obtener token JWT
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useGoogleAuth } from '@/hooks/useGoogleAuth';

function LoginContent() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('admin@true.com.uy');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const { signInWithGoogle, isLoading: googleLoading } = useGoogleAuth();

  // Verificar si hay error de backend en la URL
  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam === 'backend-auth-failed') {
      setError('Error al autenticar con el servidor. Por favor, intenta de nuevo.');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(email, password);
      if (!result.success) {
        setError(result.error || 'Error de autenticación');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      if (!result.success) {
        setError(result.error || 'Error en autenticación con Google');
      }
    } catch (err) {
      setError('Error de conexión con Google');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-lg shadow-md border p-6">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Acceso a ASUR
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Asociación Uruguaya de Sordos
            </p>
          </div>
          
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded text-sm">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-1">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                placeholder="tu-email@ejemplo.com"
                required
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-900 mb-1">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-400 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-500"
                placeholder="Ingresa tu contraseña"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-colors text-sm font-medium"
            >
              {loading ? 'Iniciando...' : 'Iniciar Sesión'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-700 font-medium">O continúa con</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full flex justify-center items-center py-2 px-3 border border-gray-400 rounded bg-white text-sm text-gray-800 font-medium hover:bg-gray-50 hover:border-gray-500 disabled:opacity-50"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {googleLoading ? 'Conectando...' : 'Google'}
            </button>
            
            <button
              type="button"
              onClick={() => alert('Microsoft OAuth próximamente')}
              className="w-full flex justify-center items-center py-2 px-3 border border-gray-400 rounded bg-white text-sm text-gray-800 font-medium hover:bg-gray-50 hover:border-gray-500"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                <path fill="#00A1F1" d="M11.4 0H0v11.4h11.4V0z"/>
                <path fill="#00A1F1" d="M24 0H12.6v11.4H24V0z"/>
                <path fill="#00A1F1" d="M11.4 12.6H0V24h11.4V12.6z"/>
                <path fill="#00A1F1" d="M24 12.6H12.6V24H24V12.6z"/>
              </svg>
              Microsoft
            </button>
          </div>
          
          {/* Enlaces y demo */}
          <div className="mt-4 text-center text-sm">
            <Link 
              href="/auth/register"
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              ¿Eres nuevo? Regístrate con Google
            </Link>
          </div>
          
          <div className="mt-4 bg-blue-50 border border-blue-300 rounded p-3">
            <p className="text-sm text-blue-900 font-medium">
              <strong>Cuenta de prueba:</strong> admin@true.com.uy / admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  )
}