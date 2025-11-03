'use client';

import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import { usuariosApi } from '@/lib/api';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

interface EditUserModalProps {
  user: UserWithId | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EditUserModal({ user, isOpen, onClose }: EditUserModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<UserWithId>>({});

  // Inicializar formulario cuando se abre el modal
  useEffect(() => {
    if (user && isOpen) {
      setFormData({
        priNombre: user.priNombre,
        segNombre: user.segNombre || '',
        priApellido: user.priApellido,
        segApellido: user.segApellido || '',
        nroDocumento: user.nroDocumento,
        tipoDoc: user.tipoDoc,
        fecNacimiento: user.fecNacimiento,
        mail: user.mail,
        calle: user.calle,
        nroPuerta: user.nroPuerta,
        nroApartamento: user.nroApartamento || '',
        bis: user.bis,
        codPostal: user.codPostal || '',
        id_rol: user.id_rol,
        usuEstado: user.usuEstado
      });
    }
  }, [user, isOpen]);

  if (!isOpen || !user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Combinar datos originales con cambios del formulario
      const updatedUser = { ...user, ...formData };
      
      // Crear el DTO en el formato que espera el backend
      const updateData = {
        nroDocumento: updatedUser.nroDocumento,
        priNombre: updatedUser.priNombre,
        segNombre: updatedUser.segNombre || '',
        priApellido: updatedUser.priApellido,
        segApellido: updatedUser.segApellido || '',
        tipoDoc: updatedUser.tipoDoc,
        fecNacimiento: updatedUser.fecNacimiento,
        email: updatedUser.mail, // Backend usa 'email', frontend usa 'mail'
        usuEstado: updatedUser.usuEstado,
        calle: updatedUser.calle,
        nroPuerta: updatedUser.nroPuerta,
        nroApartamento: updatedUser.nroApartamento || '',
        bis: updatedUser.bis || false,
        codPostal: updatedUser.codPostal || '',
        idCiudad: updatedUser.idCiudad || 1, // Valor por defecto
        idPerfil: updatedUser.id_rol, // IMPORTANTE: Usar id_rol como idPerfil
        contrasena: 'temp123', // Contraseña temporal (requerida por el DTO)
        telefonos: [] // Lista vacía por defecto
      };
      
      await usuariosApi.actualizar(Number(user.idUsuario), updateData);
      alert('Usuario actualizado exitosamente');
      window.location.reload();
      onClose();
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      alert('Error al actualizar el usuario');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof UserWithId, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fondo difuminado */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal content */}
      <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl transform transition-all overflow-hidden">
        <div className="overflow-y-auto max-h-[90vh]">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <FontAwesomeIcon icon={faEdit} className="text-blue-500" />
              Editar Usuario
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              ×
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Información personal */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Personal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Primer Nombre *</label>
                <input
                  type="text"
                  value={formData.priNombre || ''}
                  onChange={(e) => handleInputChange('priNombre', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Segundo Nombre</label>
                <input
                  type="text"
                  value={formData.segNombre || ''}
                  onChange={(e) => handleInputChange('segNombre', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Primer Apellido *</label>
                <input
                  type="text"
                  value={formData.priApellido || ''}
                  onChange={(e) => handleInputChange('priApellido', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Segundo Apellido</label>
                <input
                  type="text"
                  value={formData.segApellido || ''}
                  onChange={(e) => handleInputChange('segApellido', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Tipo Documento *</label>
                <select
                  value={formData.tipoDoc || ''}
                  onChange={(e) => handleInputChange('tipoDoc', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="CI">Cédula de Identidad</option>
                  <option value="DNI">Documento Nacional</option>
                  <option value="PASAPORTE">Pasaporte</option>
                  <option value="OTRO">Otro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Nº Documento *</label>
                <input
                  type="text"
                  value={formData.nroDocumento || ''}
                  onChange={(e) => handleInputChange('nroDocumento', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Fecha Nacimiento *</label>
                <input
                  type="date"
                  value={formData.fecNacimiento || ''}
                  onChange={(e) => handleInputChange('fecNacimiento', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.mail || ''}
                  onChange={(e) => handleInputChange('mail', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
            </div>
          </div>

          {/* Dirección */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Dirección</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Calle *</label>
                <input
                  type="text"
                  value={formData.calle || ''}
                  onChange={(e) => handleInputChange('calle', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Nº Puerta *</label>
                <input
                  type="text"
                  value={formData.nroPuerta || ''}
                  onChange={(e) => handleInputChange('nroPuerta', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Apartamento</label>
                <input
                  type="text"
                  value={formData.nroApartamento || ''}
                  onChange={(e) => handleInputChange('nroApartamento', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Código Postal</label>
                <input
                  type="text"
                  value={formData.codPostal || ''}
                  onChange={(e) => handleInputChange('codPostal', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="bis"
                  checked={formData.bis || false}
                  onChange={(e) => handleInputChange('bis', e.target.checked)}
                  className="mr-2 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="bis" className="text-sm font-semibold text-gray-800">Bis</label>
              </div>
            </div>
          </div>

          {/* Rol y Estado */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rol y Estado</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Rol *</label>
                <select
                  value={formData.id_rol || ''}
                  onChange={(e) => handleInputChange('id_rol', Number(e.target.value))}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value={1}>Admin</option>
                  <option value={2}>Aux Admin</option>
                  <option value={3}>Socio</option>
                  <option value={4}>No Socio</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Estado *</label>
                <select
                  value={formData.usuEstado || ''}
                  onChange={(e) => handleInputChange('usuEstado', e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="ACTIVO">Activo</option>
                  <option value="INACTIVO">Inactivo</option>
                </select>
              </div>
            </div>
          </div>
        </form>
        
        <div className="p-6 border-t border-gray-200">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-700 font-medium border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50"
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faEdit} className="mr-2" />
              {isLoading ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}