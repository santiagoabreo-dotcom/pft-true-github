'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AsurLogo from '@/components/AsurLogo';
import { authApi } from '@/lib/api';
import { useGoogleAuth } from '@/hooks/useGoogleAuth';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { signInWithGoogle, isLoading: googleLoading } = useGoogleAuth();
  
  // Formulario simplificado que mapea a la API completa
  const [formData, setFormData] = useState({
    priNombre: '',
    priApellido: '',
    email: '',
    nroDocumento: '',
    telefono: '',
    contrasena: '',
    confirmarContrasena: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validaciones
    if (formData.contrasena !== formData.confirmarContrasena) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    if (formData.contrasena.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setLoading(false);
      return;
    }

    try {
      // Mapear los datos del formulario simplificado a la API completa
      const dataToSend = {
        nroDocumento: formData.nroDocumento,
        priNombre: formData.priNombre,
        segNombre: '', // Opcional
        priApellido: formData.priApellido,
        segApellido: '', // Opcional
        tipoDoc: 'CI',
        fecNacimiento: '1990-01-01', // Fecha por defecto (se puede mejorar)
        email: formData.email,
        contrasena: formData.contrasena,
        calle: 'No especificada', // Valores por defecto
        nroPuerta: '000',
        nroApartamento: '',
        bis: false,
        codPostal: '11000',
        idCiudad: 1, // Montevideo por defecto
        idPerfil: 1, // Perfil por defecto
        id_rol: 5, // Sin verificar
        usuEstado: 'ACTIVO',
        telefonos: [{ numero: formData.telefono, tipo: 'CELULAR' }]
      };

      await authApi.register(dataToSend);
      setSuccess(true);
      
      // Redirigir después de 3 segundos
      setTimeout(() => {
        router.push('/auth/login');
      }, 3000);
    } catch (error: any) {
      console.error('Error en registro:', error);
      const message = error.response?.data?.message || 'Error al crear la cuenta';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const result = await signInWithGoogle();
      if (!result.success) {
        setError(result.error || 'Error en registro con Google');
      }
    } catch (err) {
      setError('Error de conexión con Google');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 text-green-600">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              ¡Cuenta creada exitosamente!
            </h2>
            <p className="mt-2 text-center text-sm text-gray-800 font-medium">
              Te hemos enviado un email de bienvenida.
              Serás redirigido al login en unos segundos...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg border border-gray-300 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
                <AsurLogo width={32} height={32} color="#ffffff" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Crear Cuenta</h1>
            <p className="text-gray-800 text-sm font-medium">Únete a la comunidad ASUR</p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-50 border border-red-300 text-red-900 px-4 py-3 rounded-lg text-sm font-medium">
                {error}
              </div>
            )}

            {/* Nombre y Apellido */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="priNombre" className="block text-sm font-bold text-gray-900 mb-2">
                  Nombre *
                </label>
                <input
                  id="priNombre"
                  name="priNombre"
                  type="text"
                  value={formData.priNombre}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div>
                <label htmlFor="priApellido" className="block text-sm font-bold text-gray-900 mb-2">
                  Apellido *
                </label>
                <input
                  id="priApellido"
                  name="priApellido"
                  type="text"
                  value={formData.priApellido}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                  placeholder="Tu apellido"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                placeholder="tu@email.com"
                required
              />
            </div>

            {/* Documento */}
            <div>
              <label htmlFor="nroDocumento" className="block text-sm font-bold text-gray-900 mb-2">
                Documento *
              </label>
              <input
                id="nroDocumento"
                name="nroDocumento"
                type="text"
                value={formData.nroDocumento}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                placeholder="12345678"
                required
              />
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="telefono" className="block text-sm font-bold text-gray-900 mb-2">
                Teléfono *
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                value={formData.telefono}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                placeholder="099123456"
                required
              />
            </div>

            {/* Contraseña */}
            <div>
              <label htmlFor="contrasena" className="block text-sm font-bold text-gray-900 mb-2">
                Contraseña *
              </label>
              <input
                id="contrasena"
                name="contrasena"
                type="password"
                value={formData.contrasena}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                placeholder="Mínimo 6 caracteres"
                required
                minLength={6}
              />
            </div>

            {/* Confirmar Contraseña */}
            <div>
              <label htmlFor="confirmarContrasena" className="block text-sm font-bold text-gray-900 mb-2">
                Confirmar Contraseña *
              </label>
              <input
                id="confirmarContrasena"
                name="confirmarContrasena"
                type="password"
                value={formData.confirmarContrasena}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-gray-900 placeholder-gray-500"
                placeholder="Confirma tu contraseña"
                required
                minLength={6}
              />
            </div>

            {/* Botón de registro */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors text-sm font-semibold shadow-md"
            >
              {loading ? 'Registrando...' : 'Crear Cuenta'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-700 font-medium">O regístrate con</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleRegister}
              disabled={googleLoading}
              className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 disabled:opacity-50"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {googleLoading ? 'Conectando...' : 'Continuar con Google'}
            </button>

            <button
              type="button"
              onClick={() => alert('Función de Microsoft OAuth será implementada próximamente')}
              className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#00A1F1" d="M11.4 0H0v11.4h11.4V0z"/>
                <path fill="#00A1F1" d="M24 0H12.6v11.4H24V0z"/>
                <path fill="#00A1F1" d="M11.4 12.6H0V24h11.4V12.6z"/>
                <path fill="#00A1F1" d="M24 12.6H12.6V24H24V12.6z"/>
              </svg>
              Continuar con Microsoft
            </button>
          </div>

          {/* Enlaces */}
          <div className="mt-4 text-center text-sm">
            <p className="text-gray-800 font-medium">
              ¿Ya tienes cuenta?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-500 font-semibold">
                Inicia sesión
              </Link>
            </p>
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">
              ← Volver al inicio
            </Link>
          </div>

          {/* Nota sobre aprobación */}
          <div className="mt-6 bg-blue-50 border border-blue-300 rounded-lg p-4">
            <p className="text-sm text-blue-900 font-medium">
              <strong>Proceso de aprobación:</strong> Tu cuenta será revisada y aprobada por un administrador antes de poder acceder al sistema.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}