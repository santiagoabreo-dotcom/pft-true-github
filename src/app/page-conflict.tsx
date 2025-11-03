// Página de bienvenida - ASUR
'use client';

import { useState } from 'react';
import Link from 'next/link';
import AsurLogo from '@/components/AsurLogo';
<<<<<<< HEAD
import { useAuth } from '@/hooks/useAuth';
=======
import LoginModal from '@/components/auth/LoginModal';
import RegisterModal from '@/components/auth/RegisterModal';
>>>>>>> origin/desarrollo
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faSignInAlt,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons';

export default function HomePage() {
<<<<<<< HEAD
  const [email, setEmail] = useState('admin@true.com.uy');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();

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

  const handleGoogleLogin = () => {
    // Placeholder for Google OAuth implementation
    alert('Función de Google OAuth será implementada próximamente');
  };

=======
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const openLogin = () => {
    setShowRegisterModal(false);
    setShowLoginModal(true);
  };

  const openRegister = () => {
    setShowLoginModal(false);
    setShowRegisterModal(true);
  };

  const closeModals = () => {
    setShowLoginModal(false);
    setShowRegisterModal(false);
  };
>>>>>>> origin/desarrollo
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <AsurLogo 
                  width={40} 
                  height={40}
                  color="#2563eb"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ASUR</h1>
                <p className="text-sm text-gray-600">Asociación de Sordos del Uruguay</p>
              </div>
            </div>
            
<<<<<<< HEAD
            <div className="flex items-center space-x-4">
              <Link 
                href="/auth/register"
=======
            <div className="flex items-center space-x-3">
              <button
                onClick={openRegister}
>>>>>>> origin/desarrollo
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <FontAwesomeIcon icon={faUserPlus} className="w-4 h-4 mr-2" />
                Registrarse
<<<<<<< HEAD
              </Link>
=======
              </button>
              
              <button
                onClick={openLogin}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FontAwesomeIcon icon={faSignInAlt} className="w-4 h-4 mr-2" />
                Iniciar Sesión
              </button>
>>>>>>> origin/desarrollo
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
<<<<<<< HEAD
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Hero Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Bienvenidos a ASUR
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Plataforma digital para la gestión de la Asociación de Sordos del Uruguay
=======
      <main className="max-w-4xl mx-auto px-4 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Bienvenidos a ASUR
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Plataforma digital para la gestión de la Asociación de Sordos del Uruguay
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openLogin}
              className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FontAwesomeIcon icon={faSignInAlt} className="w-5 h-5 mr-2" />
              Acceder al Sistema
            </button>
            
            <button
              onClick={openRegister}
              className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <FontAwesomeIcon icon={faUserPlus} className="w-5 h-5 mr-2" />
              Crear Cuenta
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faUsers} className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestión de Socios</h3>
            <p className="text-gray-600">
              Administración completa de socios y sus datos.
>>>>>>> origin/desarrollo
            </p>
            
            {/* Features Grid */}
            <div className="grid gap-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faUsers} className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Gestión de Socios</h3>
                  <p className="text-gray-600 text-sm">Administración completa de socios y sus datos.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AsurLogo width={20} height={20} color="#16a34a" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Actividades</h3>
                  <p className="text-gray-600 text-sm">Organización de eventos y actividades de la asociación.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faUsers} className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Perfiles y Roles</h3>
                  <p className="text-gray-600 text-sm">Gestión de roles y permisos en el sistema.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Iniciar Sesión</h3>
              <p className="text-gray-600">Accede a tu cuenta para gestionar el sistema</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="admin@true.com.uy"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ingresa tu contraseña"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
              >
                <FontAwesomeIcon icon={faSignInAlt} className="w-4 h-4 mr-2" />
                {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">O continúa con</span>
              </div>
            </div>

            {/* Google Login Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuar con Google
            </button>

            {/* Registration Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                ¿No tienes cuenta?{' '}
                <Link href="/auth/register" className="font-medium text-blue-600 hover:text-blue-500">
                  Regístrate aquí
                </Link>
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-2">Cuenta de prueba:</p>
                <p><strong>Email:</strong> admin@true.com.uy</p>
                <p><strong>Contraseña:</strong> admin123</p>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Sobre ASUR</h3>
            <p className="text-gray-600 mb-4">
              La Asociación de Sordos del Uruguay es una organización que promueve 
              los derechos y el bienestar de la comunidad sorda uruguaya.
            </p>
            <p className="text-gray-600">
              Este sistema digital facilita la gestión administrativa y la 
              comunicación dentro de nuestra comunidad.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <AsurLogo 
              width={20} 
              height={20}
              color="white"
            />
            <span className="font-semibold">ASUR</span>
          </div>
          <p className="text-gray-400">
            © 2025 Asociación de Sordos del Uruguay. Sistema de gestión.
          </p>
        </div>
      </footer>

      {/* Modales */}
      <LoginModal 
        isOpen={showLoginModal}
        onClose={closeModals}
        onSwitchToRegister={openRegister}
      />
      
      <RegisterModal 
        isOpen={showRegisterModal}
        onClose={closeModals}
        onSwitchToLogin={openLogin}
      />
    </div>
  );
}
