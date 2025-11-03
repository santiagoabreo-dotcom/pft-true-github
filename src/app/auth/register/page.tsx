'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usuariosApi } from '@/lib/api';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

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
      // Preparar datos para envío
      const dataToSend = {
        ...formData,
        email: formData.email,
        id_rol: 5, // Sin verificar
        usuEstado: 'ACTIVO'
      };

      await usuariosApi.crear(dataToSend);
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
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-1">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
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
      </div>
    </div>
  );
}