// Navbar simple con logo y perfil
'use client';

import { useState, useEffect, useRef } from 'react';
import AsurLogo from '@/components/AsurLogo';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faBars, faCog, faSignOutAlt, faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { useAuthStore } from '@/store/auth';
import { useLogout } from '@/hooks/useLogout';
import Link from 'next/link';

type Props = {
  onToggleSidebar?: () => void;
};

export default function Navbar({ onToggleSidebar }: Props) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, isLoggedIn } = useAuthStore();
  const { logoutComplete } = useLogout();

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await logoutComplete();
    setIsUserMenuOpen(false);
  };

  return (
    <nav className="bg-gray-800 text-white fixed top-0 left-0 right-0 z-50 h-16 shadow-lg">
      <div className="h-16 px-4">
        <div className="flex items-center justify-between h-16 relative">
          {/* Left: hamburger + texto ASUR */}
          <div className="flex items-center">
            <button
              aria-label="Abrir sidebar"
              onClick={() => onToggleSidebar && onToggleSidebar()}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
            </button>
            <div className="flex items-center ml-3">
              <span className="text-xl font-bold text-blue-400">ASUR</span>
            </div>
          </div>

          {/* Center: Solo el Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <AsurLogo 
              width={40} 
              height={40}
              color="#60a5fa"
            />
          </div>

          {/* Right: user profile o login - pegado al borde derecho */}
          <div className="relative" ref={dropdownRef}>
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {/* Foto de perfil simulada */}
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center border-2 border-gray-600">
                    <FontAwesomeIcon icon={faUser} className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm text-gray-300 hidden md:block">
                    {user?.priNombre || 'Usuario'}
                  </span>
                </button>

                {/* Dropdown del usuario */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50 border border-gray-200">
                    {/* Header del dropdown */}
                    <div className="px-4 py-3 border-b border-gray-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                          <FontAwesomeIcon icon={faUser} className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {user?.priNombre} {user?.priApellido}
                          </p>
                          <p className="text-xs text-gray-500">{user?.mail}</p>
                        </div>
                      </div>
                    </div>

                    {/* Menu items */}
                    <div className="py-1">
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <FontAwesomeIcon icon={faUser} className="w-4 h-4 mr-3 text-gray-400" />
                        Mi Perfil
                      </a>
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <FontAwesomeIcon icon={faCog} className="w-4 h-4 mr-3 text-gray-400" />
                        Configuración
                      </a>
                    </div>

                    <hr className="my-1 border-gray-100" />
                    
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <FontAwesomeIcon icon={faSignOutAlt} className="w-4 h-4 mr-3" />
                      Cerrar Sesión
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link href="/auth/login">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <FontAwesomeIcon icon={faSignInAlt} className="w-4 h-4 text-gray-300" />
                  <span className="text-sm text-gray-300 hidden md:block">Iniciar Sesión</span>
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}