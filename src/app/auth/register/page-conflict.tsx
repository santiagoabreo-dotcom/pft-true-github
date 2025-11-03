'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
<<<<<<< HEAD
import Link from 'next/link';
import AsurLogo from '@/components/AsurLogo';
import { usuariosApi } from '@/lib/api';
=======
import { usuariosApi } from '@/lib/api';
import Link from 'next/link';
>>>>>>> origin/desarrollo

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
<<<<<<< HEAD
  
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
=======

  const [formData, setFormData] = useState({
    nroDocumento: '',
    priNombre: '',
    segNombre: '',
    priApellido: '',
    segApellido: '',
    tipoDoc: 'CI',
    fecNacimiento: '',
    email: '',
    contrasena: '',
    confirmarContrasena: '',
    calle: '',
    nroPuerta: '',
    nroApartamento: '',
    bis: false,
    codPostal: '',
    idCiudad: 1, // Montevideo por defecto
    idPerfil: 1, // Perfil por defecto
    telefonos: [{ numero: '', tipo: 'CELULAR' }]
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleTelefonoChange = (index: number, field: string, value: string) => {
    const newTelefonos = [...formData.telefonos];
    newTelefonos[index] = { ...newTelefonos[index], [field]: value };
    setFormData(prev => ({ ...prev, telefonos: newTelefonos }));
  };

  const addTelefono = () => {
    setFormData(prev => ({
      ...prev,
      telefonos: [...prev.telefonos, { numero: '', tipo: 'CELULAR' }]
    }));
  };

  const removeTelefono = (index: number) => {
    if (formData.telefonos.length > 1) {
      const newTelefonos = formData.telefonos.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, telefonos: newTelefonos }));
    }
>>>>>>> origin/desarrollo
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
<<<<<<< HEAD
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
=======
      // Preparar datos para envío
      const dataToSend = {
        ...formData,
        email: formData.email,
        id_rol: 5, // Sin verificar
        usuEstado: 'ACTIVO'
>>>>>>> origin/desarrollo
      };

      await usuariosApi.crear(dataToSend);
      setSuccess(true);
      
      // Redirigir después de 3 segundos
      setTimeout(() => {
        router.push('/auth/login');
      }, 3000);
<<<<<<< HEAD
=======

>>>>>>> origin/desarrollo
    } catch (error: any) {
      console.error('Error en registro:', error);
      const message = error.response?.data?.message || 'Error al crear la cuenta';
      setError(message);
    } finally {
      setLoading(false);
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
            <p className="mt-2 text-center text-sm text-gray-600">
              Te hemos enviado un email de bienvenida.
              Serás redirigido al login en unos segundos...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
<<<<<<< HEAD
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
            <p className="text-gray-600 text-sm">Únete a la comunidad ASUR</p>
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
                <label htmlFor="priNombre" className="block text-sm font-semibold text-gray-900 mb-2">
                  Nombre *
                </label>
                <input
                  id="priNombre"
                  name="priNombre"
                  type="text"
                  value={formData.priNombre}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div>
                <label htmlFor="priApellido" className="block text-sm font-semibold text-gray-900 mb-2">
                  Apellido *
                </label>
                <input
                  id="priApellido"
                  name="priApellido"
                  type="text"
                  value={formData.priApellido}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Tu apellido"
                  required
                />
              </div>
=======
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Crear Cuenta - ASUR
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Únete a la Asociación de Sordos del Uruguay
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Documento */}
            <div>
              <label htmlFor="tipoDoc" className="block text-sm font-medium text-gray-900 mb-1">
                Tipo de Documento
              </label>
              <select
                id="tipoDoc"
                name="tipoDoc"
                value={formData.tipoDoc}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="CI">Cédula de Identidad</option>
                <option value="PASAPORTE">Pasaporte</option>
                <option value="DNI">DNI</option>
              </select>
            </div>

            <div>
              <label htmlFor="nroDocumento" className="block text-sm font-medium text-gray-900 mb-1">
                Número de Documento
              </label>
              <input
                id="nroDocumento"
                name="nroDocumento"
                type="text"
                value={formData.nroDocumento}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="12345678"
                required
              />
            </div>

            {/* Nombres */}
            <div>
              <label htmlFor="priNombre" className="block text-sm font-medium text-gray-900 mb-1">
                Primer Nombre *
              </label>
              <input
                id="priNombre"
                name="priNombre"
                type="text"
                value={formData.priNombre}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="segNombre" className="block text-sm font-medium text-gray-900 mb-1">
                Segundo Nombre
              </label>
              <input
                id="segNombre"
                name="segNombre"
                type="text"
                value={formData.segNombre}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Apellidos */}
            <div>
              <label htmlFor="priApellido" className="block text-sm font-medium text-gray-900 mb-1">
                Primer Apellido *
              </label>
              <input
                id="priApellido"
                name="priApellido"
                type="text"
                value={formData.priApellido}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label htmlFor="segApellido" className="block text-sm font-medium text-gray-900 mb-1">
                Segundo Apellido
              </label>
              <input
                id="segApellido"
                name="segApellido"
                type="text"
                value={formData.segApellido}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Fecha de nacimiento */}
            <div>
              <label htmlFor="fecNacimiento" className="block text-sm font-medium text-gray-900 mb-1">
                Fecha de Nacimiento *
              </label>
              <input
                id="fecNacimiento"
                name="fecNacimiento"
                type="date"
                value={formData.fecNacimiento}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
>>>>>>> origin/desarrollo
            </div>

            {/* Email */}
            <div>
<<<<<<< HEAD
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
=======
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-1">
>>>>>>> origin/desarrollo
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
<<<<<<< HEAD
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="tu@email.com"
                required
              />
            </div>

            {/* Documento */}
            <div>
              <label htmlFor="nroDocumento" className="block text-sm font-semibold text-gray-900 mb-2">
                Documento *
              </label>
              <input
                id="nroDocumento"
                name="nroDocumento"
                type="text"
                value={formData.nroDocumento}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="12345678"
                required
              />
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="telefono" className="block text-sm font-semibold text-gray-900 mb-2">
                Teléfono *
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                value={formData.telefono}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="099123456"
                required
              />
            </div>

            {/* Contraseña */}
            <div>
              <label htmlFor="contrasena" className="block text-sm font-semibold text-gray-900 mb-2">
                Contraseña *
              </label>
              <input
                id="contrasena"
                name="contrasena"
                type="password"
                value={formData.contrasena}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Mínimo 6 caracteres"
                required
                minLength={6}
              />
            </div>

            {/* Confirmar Contraseña */}
            <div>
              <label htmlFor="confirmarContrasena" className="block text-sm font-semibold text-gray-900 mb-2">
                Confirmar Contraseña *
              </label>
              <input
                id="confirmarContrasena"
                name="confirmarContrasena"
                type="password"
                value={formData.confirmarContrasena}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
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
              <span className="px-2 bg-white text-gray-500">O regístrate con</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => alert('Función de Google OAuth será implementada próximamente')}
              className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continuar con Google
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
            <p className="text-gray-600">
              ¿Ya tienes cuenta?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-500">
                Inicia sesión
              </Link>
            </p>
            <Link href="/" className="text-gray-500 hover:text-gray-700">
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
=======
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>

          {/* Dirección */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Dirección</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="calle" className="block text-sm font-medium text-gray-900 mb-1">
                  Calle *
                </label>
                <input
                  id="calle"
                  name="calle"
                  type="text"
                  value={formData.calle}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="nroPuerta" className="block text-sm font-medium text-gray-900 mb-1">
                  Número *
                </label>
                <input
                  id="nroPuerta"
                  name="nroPuerta"
                  type="text"
                  value={formData.nroPuerta}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="nroApartamento" className="block text-sm font-medium text-gray-900 mb-1">
                  Apartamento
                </label>
                <input
                  id="nroApartamento"
                  name="nroApartamento"
                  type="text"
                  value={formData.nroApartamento}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="codPostal" className="block text-sm font-medium text-gray-900 mb-1">
                  Código Postal
                </label>
                <input
                  id="codPostal"
                  name="codPostal"
                  type="text"
                  value={formData.codPostal}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="flex items-center">
                <input
                  id="bis"
                  name="bis"
                  type="checkbox"
                  checked={formData.bis}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="bis" className="ml-2 block text-sm text-gray-900">
                  Bis
                </label>
              </div>
            </div>
          </div>

          {/* Teléfonos */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Teléfonos</h3>
            {formData.telefonos.map((telefono, index) => (
              <div key={index} className="flex gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Número de teléfono"
                  value={telefono.numero}
                  onChange={(e) => handleTelefonoChange(index, 'numero', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <select
                  value={telefono.tipo}
                  onChange={(e) => handleTelefonoChange(index, 'tipo', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="CELULAR">Celular</option>
                  <option value="FIJO">Fijo</option>
                  <option value="TRABAJO">Trabajo</option>
                </select>
                {formData.telefonos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTelefono(index)}
                    className="px-3 py-2 text-red-600 hover:text-red-800"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addTelefono}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              + Agregar teléfono
            </button>
          </div>

          {/* Contraseñas */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Contraseña</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contrasena" className="block text-sm font-medium text-gray-900 mb-1">
                  Contraseña *
                </label>
                <input
                  id="contrasena"
                  name="contrasena"
                  type="password"
                  value={formData.contrasena}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  minLength={6}
                />
              </div>

              <div>
                <label htmlFor="confirmarContrasena" className="block text-sm font-medium text-gray-900 mb-1">
                  Confirmar Contraseña *
                </label>
                <input
                  id="confirmarContrasena"
                  name="confirmarContrasena"
                  type="password"
                  value={formData.confirmarContrasena}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  minLength={6}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Link 
              href="/auth/login"
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              ¿Ya tienes cuenta? Inicia sesión
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>
          </div>
        </form>
>>>>>>> origin/desarrollo
      </div>
    </div>
  );
}