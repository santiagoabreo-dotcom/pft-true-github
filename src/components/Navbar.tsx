// Navbar simple con logo y perfil
'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faBars } from '@fortawesome/free-solid-svg-icons';

type Props = {
  onToggleSidebar?: () => void;
};

export default function Navbar({ onToggleSidebar }: Props) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white fixed top-0 left-0 right-0 z-50 h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: hamburger + logo */}
          <div className="flex items-center">
            <button
              aria-label="Abrir sidebar"
              onClick={() => onToggleSidebar && onToggleSidebar()}
              className="p-2 rounded-md mr-3 text-gray-200 hover:bg-gray-700"
            >
              <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
            </button>

            <div className="flex-shrink-0">
              <span className="text-xl font-bold text-blue-400">ASUR</span>
            </div>
          </div>

          {/* Menú de usuario */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
            >
              <FontAwesomeIcon icon={faUser} className="w-5 h-5" />
            </button>

            {/* Dropdown del usuario */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Mi Perfil
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Configuración
                </a>
                <hr className="my-1" />
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Cerrar Sesión
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}