// Página de bienvenida - ASUR
'use client';

import { useState } from 'react';
import Link from 'next/link';
import AsurLogo from '@/components/AsurLogo';
import LoginModal from '@/components/auth/LoginModal';
import RegisterModal from '@/components/auth/RegisterModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faSignInAlt,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons';

export default function HomePage() {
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
            
            <div className="flex items-center space-x-3">
              <button
                onClick={openRegister}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <FontAwesomeIcon icon={faUserPlus} className="w-4 h-4 mr-2" />
                Registrarse
              </button>
              
              <button
                onClick={openLogin}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FontAwesomeIcon icon={faSignInAlt} className="w-4 h-4 mr-2" />
                Iniciar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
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
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <AsurLogo 
                width={24} 
                height={24}
                color="#16a34a"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Actividades</h3>
            <p className="text-gray-600">
              Organización de eventos y actividades de la asociación.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faUsers} className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Perfiles</h3>
            <p className="text-gray-600">
              Gestión de roles y permisos en el sistema.
            </p>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-lg p-8 shadow-sm border">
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
