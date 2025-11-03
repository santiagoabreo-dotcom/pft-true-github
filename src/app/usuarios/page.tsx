// Página de gestión de usuarios - ASUR
'use client';

import ABMManager from '@/components/crud/ABMManager';
import { usuariosApi } from '@/lib/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faUserCheck, faClock, faCheckCircle, faTimesCircle, faTrash, faEdit, faEye } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';
import type { User } from '@/types';
import type { ABMConfig, ColumnConfig, FormField } from '@/types/abm';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

// Componente del modal de vista de usuario
const ViewUserModal = ({ user, isOpen, onClose }: { 
  user: UserWithId | null; 
  isOpen: boolean; 
  onClose: () => void;
}) => {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <FontAwesomeIcon icon={faEye} className="text-blue-500" />
              Detalles del Usuario
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              ×
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Información personal */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FontAwesomeIcon icon={faUserCheck} className="text-green-500" />
              Información Personal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Nombre Completo</label>
                <p className="text-gray-900">{`${user.priNombre || ''} ${user.segNombre || ''} ${user.priApellido || ''} ${user.segApellido || ''}`.trim()}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Nº Socio</label>
                <p className="text-gray-900">{user.nroSocio ? String(user.nroSocio).padStart(2, '0') : 'N/A'}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Documento</label>
                <p className="text-gray-900">{user.tipoDoc} {user.nroDocumento}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Fecha de Nacimiento</label>
                <p className="text-gray-900">{user.fecNacimiento || 'No especificada'}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Email</label>
                <p className="text-gray-900">{user.mail}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Código Postal</label>
                <p className="text-gray-900">{user.codPostal || 'No especificado'}</p>
              </div>
            </div>
          </div>

          {/* Dirección */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Dirección</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Calle</label>
                <p className="text-gray-900">{user.calle}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Número</label>
                <p className="text-gray-900">{user.nroPuerta}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Apartamento</label>
                <p className="text-gray-900">{user.nroApartamento || 'N/A'}</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Bis</label>
                <p className="text-gray-900">{user.bis ? 'Sí' : 'No'}</p>
              </div>
            </div>
          </div>

          {/* Estado y Rol */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado del Usuario</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Estado</label>
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    user.usuEstado === 'ACTIVO' ? 'bg-green-100 text-green-800' :
                    user.usuEstado === 'INACTIVO' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user.usuEstado}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600">Rol</label>
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    user.id_rol === 1 ? 'bg-purple-100 text-purple-800' :
                    user.id_rol === 2 ? 'bg-blue-100 text-blue-800' :
                    user.id_rol === 3 ? 'bg-green-100 text-green-800' :
                    user.id_rol === 5 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {user.id_rol === 1 ? 'Admin' :
                     user.id_rol === 2 ? 'Aux Admin' :
                     user.id_rol === 3 ? 'Socio' :
                     user.id_rol === 4 ? 'No Socio' :
                     user.id_rol === 5 ? 'Sin Verificar' :
                     'Desconocido'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6 border-t border-gray-200">
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente del modal de edición de usuario
const EditUserModal = ({ user, isOpen, onClose }: { 
  user: UserWithId | null; 
  isOpen: boolean; 
  onClose: () => void;
}) => {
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
      await usuariosApi.actualizar(Number(user.idUsuario), {
        ...user,
        ...formData
      });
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
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Primer Nombre *</label>
                <input
                  type="text"
                  value={formData.priNombre || ''}
                  onChange={(e) => handleInputChange('priNombre', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Segundo Nombre</label>
                <input
                  type="text"
                  value={formData.segNombre || ''}
                  onChange={(e) => handleInputChange('segNombre', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primer Apellido *</label>
                <input
                  type="text"
                  value={formData.priApellido || ''}
                  onChange={(e) => handleInputChange('priApellido', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Segundo Apellido</label>
                <input
                  type="text"
                  value={formData.segApellido || ''}
                  onChange={(e) => handleInputChange('segApellido', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo Documento *</label>
                <select
                  value={formData.tipoDoc || ''}
                  onChange={(e) => handleInputChange('tipoDoc', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Nº Documento *</label>
                <input
                  type="text"
                  value={formData.nroDocumento || ''}
                  onChange={(e) => handleInputChange('nroDocumento', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fecha Nacimiento *</label>
                <input
                  type="date"
                  value={formData.fecNacimiento || ''}
                  onChange={(e) => handleInputChange('fecNacimiento', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={formData.mail || ''}
                  onChange={(e) => handleInputChange('mail', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Calle *</label>
                <input
                  type="text"
                  value={formData.calle || ''}
                  onChange={(e) => handleInputChange('calle', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nº Puerta *</label>
                <input
                  type="text"
                  value={formData.nroPuerta || ''}
                  onChange={(e) => handleInputChange('nroPuerta', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Apartamento</label>
                <input
                  type="text"
                  value={formData.nroApartamento || ''}
                  onChange={(e) => handleInputChange('nroApartamento', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Código Postal</label>
                <input
                  type="text"
                  value={formData.codPostal || ''}
                  onChange={(e) => handleInputChange('codPostal', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="bis"
                  checked={formData.bis || false}
                  onChange={(e) => handleInputChange('bis', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="bis" className="text-sm font-medium text-gray-700">Bis</label>
              </div>
            </div>
          </div>

          {/* Rol y Estado */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rol y Estado</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rol *</label>
                <select
                  value={formData.id_rol || ''}
                  onChange={(e) => handleInputChange('id_rol', Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Estado *</label>
                <select
                  value={formData.usuEstado || ''}
                  onChange={(e) => handleInputChange('usuEstado', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50"
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faEdit} className="mr-2" />
              {isLoading ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente del modal de aprobación
const ApprovalModal = ({ user, isOpen, onClose }: { 
  user: UserWithId | null; 
  isOpen: boolean; 
  onClose: () => void;
}) => {
  const [isLoading, setIsLoading] = useState(false);

  // Determinar el estado del usuario
  const isPending = user?.id_rol === 5; // SIN_VERIFICAR
  const isApproved = user && user.id_rol !== 5 && user.usuEstado === 'ACTIVO';
  const isRejected = user?.usuEstado === 'INACTIVO';

  const handleApprove = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      await usuariosApi.actualizar(Number(user.idUsuario), {
        ...user,
        id_rol: 4, // NO_SOCIO por defecto
        usuEstado: 'ACTIVO'
      });
      alert('Usuario aprobado exitosamente');
      window.location.reload();
    } catch (error) {
      console.error('Error al aprobar usuario:', error);
      alert('Error al aprobar el usuario');
    } finally {
      setIsLoading(false);
      onClose();
    }
  };

  const handleReject = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      await usuariosApi.actualizar(Number(user.idUsuario), {
        ...user,
        usuEstado: 'INACTIVO'
      });
      alert('Usuario rechazado');
      window.location.reload();
    } catch (error) {
      console.error('Error al rechazar usuario:', error);
      alert('Error al rechazar el usuario');
    } finally {
      setIsLoading(false);
      onClose();
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fondo difuminado */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal content */}
      <div className="relative bg-white rounded-xl shadow-2xl p-6 max-w-lg w-full mx-4 transform transition-all">
        <h3 className="text-xl font-semibold mb-6 text-gray-900">
          Gestión de Usuario
        </h3>
        
        {/* Información del usuario */}
        <div className="mb-6 space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Nombre completo</span>
            <span className="text-sm text-gray-900">{user.priNombre} {user.priApellido}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Email</span>
            <span className="text-sm text-gray-900">{user.mail}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Documento</span>
            <span className="text-sm text-gray-900">{user.tipoDoc}: {user.nroDocumento}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Número de socio</span>
            <span className="text-sm text-gray-900">
              {user.nroSocio ? String(user.nroSocio).padStart(2, '0') : 'N/A'}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Estado actual</span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              user.usuEstado === 'ACTIVO' ? 'bg-green-100 text-green-800' :
              user.usuEstado === 'INACTIVO' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {user.usuEstado}
            </span>
          </div>
        </div>
        
        <div className="mb-6 text-center">
          {isPending && (
            <div className="p-3 bg-yellow-50 rounded-lg">
              <p className="text-yellow-800 font-medium flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faClock} />
                Usuario pendiente de aprobación
              </p>
              <p className="text-yellow-600 text-sm">Este socio necesita ser aprobado para acceder al sistema</p>
            </div>
          )}
          {isApproved && (
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="text-green-800 font-medium flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faCheckCircle} />
                Socio aprobado
              </p>
              <p className="text-green-600 text-sm">Este socio tiene acceso activo al sistema</p>
            </div>
          )}
          {isRejected && (
            <div className="p-3 bg-red-50 rounded-lg">
              <p className="text-red-800 font-medium flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faTimesCircle} />
                Socio rechazado
              </p>
              <p className="text-red-600 text-sm">Este socio está inactivo en el sistema</p>
            </div>
          )}
        </div>
        
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            disabled={isLoading}
          >
            {isPending ? 'Cancelar' : 'Cerrar'}
          </button>
          
          {isPending && (
            <>
              <button
                onClick={handleReject}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center disabled:opacity-50"
                disabled={isLoading}
              >
                <FontAwesomeIcon icon={faTimes} className="mr-2" />
                {isLoading ? 'Rechazando...' : 'Rechazar'}
              </button>
              <button
                onClick={handleApprove}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center disabled:opacity-50"
                disabled={isLoading}
              >
                <FontAwesomeIcon icon={faCheck} className="mr-2" />
                {isLoading ? 'Activando...' : 'Activar Socio'}
              </button>
            </>
          )}
          
          {isRejected && (
            <button
              onClick={handleApprove}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center disabled:opacity-50"
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faCheck} className="mr-2" />
              {isLoading ? 'Activando...' : 'Activar Usuario'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Funciones auxiliares para manejo de usuarios
const handleUserApproval = async (user: UserWithId, action: 'approve' | 'reject') => {
  if (action === 'approve') {
    try {
      await usuariosApi.actualizar(Number(user.idUsuario), {
        ...user,
        id_rol: 4, // NO_SOCIO por defecto
        usuEstado: 'ACTIVO'
      });
      alert('Usuario aprobado exitosamente');
    } catch (error) {
      console.error('Error al aprobar usuario:', error);
      alert('Error al aprobar el usuario');
    }
  } else {
    try {
      await usuariosApi.actualizar(Number(user.idUsuario), {
        ...user,
        usuEstado: 'INACTIVO'
      });
      alert('Usuario rechazado exitosamente');
    } catch (error) {
      console.error('Error al rechazar usuario:', error);
      alert('Error al rechazar el usuario');
    }
  }
};

// Configuración de columnas para la tabla de usuarios
const columns: ColumnConfig<UserWithId>[] = [
  {
    key: 'nroSocio',
    label: 'Nº Socio',
    type: 'number',
    width: 'w-24',
    sortable: true,
    render: (value) => {
      if (value === null || value === undefined || value === 0) {
        return 'N/A';
      }
      return String(value).padStart(2, '0');
    }
  },
  {
    key: 'nroDocumento',
    label: 'Documento',
    type: 'text',
    sortable: true,
    searchable: true,
    render: (value) => value || 'Sin documento'
  },
  {
    key: 'priNombre',
    label: 'Nombre',
    type: 'text',
    sortable: true,
    searchable: true,
    render: (value, row) => {
      const nombre = row.priNombre || '';
      const segNombre = row.segNombre || '';
      return `${nombre} ${segNombre}`.trim() || 'Sin nombre';
    }
  },
  {
    key: 'priApellido',
    label: 'Apellido',
    type: 'text',
    sortable: true,
    searchable: true,
    render: (value, row) => {
      const apellido = row.priApellido || '';
      const segApellido = row.segApellido || '';
      return `${apellido} ${segApellido}`.trim() || 'Sin apellido';
    }
  },
  {
    key: 'mail',
    label: 'Email',
    type: 'email',
    sortable: true,
    searchable: true
  },
  {
    key: 'usuEstado',
    label: 'Estado',
    type: 'text',
    sortable: true,
    render: (value) => {
      const estado = value || 'DESCONOCIDO';
      const colorClass = 
        estado === 'ACTIVO' ? 'bg-green-100 text-green-800' :
        estado === 'INACTIVO' ? 'bg-red-100 text-red-800' :
        'bg-yellow-100 text-yellow-800';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {estado}
        </span>
      );
    }
  },
  {
    key: 'id_rol',
    label: 'Rol',
    type: 'text',
    sortable: true,
    render: (value) => {
      const roleNames: Record<number, string> = {
        1: 'Admin',
        2: 'Aux Admin',
        3: 'Socio',
        4: 'No Socio',
        5: 'Sin Verificar'
      };
      
      const roleName = roleNames[value as number] || 'Desconocido';
      const colorClass = 
        roleName === 'Admin' ? 'bg-purple-100 text-purple-800' :
        roleName === 'Aux Admin' ? 'bg-blue-100 text-blue-800' :
        roleName === 'Socio' ? 'bg-green-100 text-green-800' :
        roleName === 'Sin Verificar' ? 'bg-yellow-100 text-yellow-800 animate-pulse' :
        'bg-gray-100 text-gray-800';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {roleName}
        </span>
      );
    }
  }
];

// Configuración de campos del formulario
const formFields: FormField<UserWithId>[] = [
  {
    key: 'nroDocumento',
    label: 'Nº Documento',
    type: 'text',
    required: true,
    placeholder: '12345678'
  },
  {
    key: 'tipoDoc',
    label: 'Tipo Documento',
    type: 'select',
    required: true,
    options: [
      { label: 'Cédula de Identidad', value: 'CI' },
      { label: 'Documento Nacional', value: 'DNI' },
      { label: 'Pasaporte', value: 'PASAPORTE' },
      { label: 'Otro', value: 'OTRO' }
    ]
  },
  {
    key: 'priNombre',
    label: 'Primer Nombre',
    type: 'text',
    required: true,
    placeholder: 'Juan'
  },
  {
    key: 'segNombre',
    label: 'Segundo Nombre',
    type: 'text',
    placeholder: 'Carlos'
  },
  {
    key: 'priApellido',
    label: 'Primer Apellido',
    type: 'text',
    required: true,
    placeholder: 'Pérez'
  },
  {
    key: 'segApellido',
    label: 'Segundo Apellido',
    type: 'text',
    placeholder: 'García'
  },
  {
    key: 'fecNacimiento',
    label: 'Fecha Nacimiento',
    type: 'date',
    required: true
  },
  {
    key: 'mail',
    label: 'Email',
    type: 'email',
    required: true,
    placeholder: 'usuario@asur.org.uy'
  },
  {
    key: 'calle',
    label: 'Calle',
    type: 'text',
    required: true,
    placeholder: 'Av. 18 de Julio'
  },
  {
    key: 'nroPuerta',
    label: 'Nº Puerta',
    type: 'text',
    required: true,
    placeholder: '1234'
  },
  {
    key: 'nroApartamento',
    label: 'Nº Apartamento',
    type: 'text',
    placeholder: '3A'
  },
  {
    key: 'bis',
    label: 'Bis',
    type: 'checkbox',
    defaultValue: false
  },
  {
    key: 'codPostal',
    label: 'Código Postal',
    type: 'text',
    placeholder: '11200'
  },
  {
    key: 'id_rol',
    label: 'Rol',
    type: 'select',
    required: true,
    options: [
      { label: 'Administrador', value: 1 },
      { label: 'Auxiliar Administrativo', value: 2 },
      { label: 'Socio', value: 3 },
      { label: 'No Socio', value: 4 },
      { label: 'Sin Verificar', value: 5 }
    ]
  },
  {
    key: 'usuEstado',
    label: 'Estado Usuario',
    type: 'select',
    required: true,
    options: [
      { label: 'Activo', value: 'ACTIVO' },
      { label: 'Inactivo', value: 'INACTIVO' },
      { label: 'Sin Validar', value: 'SIN VALIDAR' }
    ],
    defaultValue: 'SIN VALIDAR'
  }
];

// Adaptador para que la API existente funcione con el ABM
const usuariosApiAdapter = {
  list: async () => {
    console.log('Llamando a usuariosApi.listar()...');
    try {
      const response = await usuariosApi.listar();
      console.log('Respuesta de API usuarios:', response);
      
      // Agregar campo id para compatibilidad con ABM
      const dataWithId = response.data.map((user: User) => ({
        ...user,
        id: user.idUsuario
      }));
      
      console.log('Datos procesados para ABM:', dataWithId);
      console.log('Primer usuario ejemplo:', dataWithId[0]);
      console.log('nroSocio del primer usuario:', dataWithId[0]?.nroSocio);
      return { data: dataWithId };
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
      throw error;
    }
  },
  
  create: async (data: Partial<UserWithId>) => {
    const response = await usuariosApi.crear(data);
    return { data: response.data };
  },
  
  update: async (id: string | number, data: Partial<UserWithId>) => {
    const response = await usuariosApi.actualizar(Number(id), data);
    return { data: response.data };
  },
  
  delete: async (id: string | number) => {
    await usuariosApi.eliminar(Number(id));
  }
};

export default function UsuariosPage() {
  const [modalUser, setModalUser] = useState<UserWithId | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Estados para modal de vista
  const [viewUser, setViewUser] = useState<UserWithId | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  
  // Estados para modal de edición
  const [editUser, setEditUser] = useState<UserWithId | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const openApprovalModal = (user: UserWithId) => {
    setModalUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalUser(null);
  };

  const closeViewModal = () => {
    setIsViewModalOpen(false);
    setViewUser(null);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditUser(null);
  };

  // Función para baja lógica
  const handleLogicalDelete = async (user: UserWithId) => {
    const confirmDelete = confirm(`¿Está seguro de que desea dar de baja al usuario ${user.priNombre} ${user.priApellido}?`);
    if (!confirmDelete) return;

    try {
      await usuariosApi.actualizar(Number(user.idUsuario), {
        ...user,
        usuEstado: 'INACTIVO'
      });
      alert('Usuario dado de baja exitosamente');
      window.location.reload();
    } catch (error) {
      console.error('Error al dar de baja al usuario:', error);
      alert('Error al dar de baja al usuario');
    }
  };

  // Función para editar usuario
  const handleEditUser = (user: UserWithId) => {
    setEditUser(user);
    setIsEditModalOpen(true);
  };

  // Función para ver usuario
  const handleViewUser = (user: UserWithId) => {
    setViewUser(user);
    setIsViewModalOpen(true);
  };

  // Configuración completa del ABM para usuarios con referencia al estado del modal
  const usuariosConfig: ABMConfig<UserWithId> = {
    title: 'Gestión de Usuarios',
    columns,
    formFields,
    api: usuariosApiAdapter,
    searchPlaceholder: 'Buscar por documento, nombre o email...',
    pageSize: 10,
    allowSearch: true,
    allowPagination: true,
    actions: {
      create: false,
      edit: false, // Deshabilitamos el edit del ABM para usar nuestros custom
      delete: false, // Deshabilitamos el delete del ABM para usar baja lógica
      custom: [
        {
          key: 'view-user',
          label: 'Ver',
          icon: faEye,
          color: 'primary', // Azul para ver
          onClick: (user) => {
            handleViewUser(user);
          }
        },
        {
          key: 'edit-user',
          label: 'Editar',
          icon: faEdit,
          color: 'info', // Cyan para editar
          condition: (user) => user.usuEstado === 'ACTIVO' && user.id_rol !== 5, // Solo usuarios activos y no pendientes
          onClick: (user) => {
            handleEditUser(user);
          }
        },
        {
          key: 'logical-delete',
          label: 'Dar de baja',
          icon: faTrash,
          color: 'danger', // Rojo para dar de baja
          condition: (user) => user.usuEstado === 'ACTIVO' && user.id_rol !== 5, // Solo usuarios activos y no pendientes
          onClick: (user) => {
            handleLogicalDelete(user);
          }
        },
        {
          key: 'manage-pending',
          label: 'Gestionar',
          icon: faUserCheck,
          color: 'warning', // Amarillo para pendientes
          condition: (user) => user.id_rol === 5, // Solo para usuarios SIN_VERIFICAR
          onClick: (user) => {
            openApprovalModal(user);
          }
        },
        {
          key: 'reactivate-user',
          label: 'Reactivar',
          icon: faCheck,
          color: 'success', // Verde para reactivar
          condition: (user) => user.usuEstado === 'INACTIVO' && user.id_rol !== 5, // Solo usuarios inactivos y no pendientes
          onClick: (user) => {
            openApprovalModal(user);
          }
        }
      ]
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
            <p className="mt-2 text-gray-600">
              Administra los usuarios del sistema ASUR
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-1 shadow-sm">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faUserCheck} className="text-blue-500 text-sm" />
              <span className="text-blue-700 text-sm">
                Revisar usuarios pendientes
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ABM Component */}
      <ABMManager config={usuariosConfig} />
      
      {/* Modal de vista de usuario */}
      <ViewUserModal 
        user={viewUser}
        isOpen={isViewModalOpen}
        onClose={closeViewModal}
      />
      
      {/* Modal de edición de usuario */}
      <EditUserModal 
        user={editUser}
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
      />
      
      {/* Modal de aprobación */}
      <ApprovalModal 
        user={modalUser}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}