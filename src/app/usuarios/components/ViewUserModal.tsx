'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faUserCheck } from '@fortawesome/free-solid-svg-icons';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

interface ViewUserModalProps {
  user: UserWithId | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ViewUserModal({ user, isOpen, onClose }: ViewUserModalProps) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fondo difuminado */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal content */}
      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] shadow-2xl transform transition-all overflow-hidden">
        <div className="overflow-y-auto max-h-[90vh]">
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
    </div>
  );
}