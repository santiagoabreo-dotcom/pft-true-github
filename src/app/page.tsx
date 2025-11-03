// Página de bienvenida - ASUR
'use client';

import Link from 'next/link';
import AsurLogo from '@/components/AsurLogo';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faSignInAlt,
  faUserPlus,
  faShieldAlt,
  faCalendarCheck,
  faFileAlt
} from '@fortawesome/free-solid-svg-icons';

export default function HomePage() {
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
              <Link
                href="/auth/register"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <FontAwesomeIcon icon={faUserPlus} className="w-4 h-4 mr-2" />
                Registrarse
              </Link>
              
              <Link
                href="/auth/login"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FontAwesomeIcon icon={faSignInAlt} className="w-4 h-4 mr-2" />
                Iniciar Sesión
              </Link>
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
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FontAwesomeIcon icon={faSignInAlt} className="w-5 h-5 mr-2" />
              Acceder al Sistema
            </Link>
            
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-blue-600 bg-white border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <FontAwesomeIcon icon={faUserPlus} className="w-5 h-5 mr-2" />
              Crear Cuenta
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faUsers} className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestión de Socios</h3>
            <p className="text-gray-600">
              Administra la información de socios y mantén actualizada la base de datos
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faCalendarCheck} className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Eventos y Actividades</h3>
            <p className="text-gray-600">
              Organiza y gestiona eventos, talleres y actividades de la asociación
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faShieldAlt} className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Seguridad</h3>
            <p className="text-gray-600">
              Sistema seguro con autenticación y control de acceso por roles
            </p>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Acerca de ASUR</h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              La Asociación de Sordos del Uruguay es una organización dedicada a promover 
              los derechos y el bienestar de la comunidad sorda en nuestro país. 
              Nuestra plataforma digital facilita la gestión administrativa y 
              fortalece la comunicación entre socios.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Nuestra Misión</h4>
              <p className="text-gray-600">
                Promover la inclusión social, educativa y laboral de las personas 
                sordas, defendiendo sus derechos y fomentando el uso de la 
                Lengua de Señas Uruguaya.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Nuestros Valores</h4>
              <p className="text-gray-600">
                Inclusión, respeto por la diversidad, accesibilidad, 
                solidaridad y compromiso con la comunidad sorda del Uruguay.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              ¿Eres miembro de ASUR?
            </h3>
            <p className="text-gray-600 mb-6">
              Accede a tu cuenta para gestionar tu información, 
              consultar eventos y mantenerte conectado con la comunidad.
            </p>
            <Link
              href="/auth/login"
              className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FontAwesomeIcon icon={faSignInAlt} className="w-4 h-4 mr-2" />
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              © 2024 Asociación de Sordos del Uruguay (ASUR)
            </p>
            <p className="text-sm">
              Plataforma desarrollada para la gestión de socios y actividades
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}