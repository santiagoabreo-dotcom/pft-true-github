'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faClock, faCheckCircle, faTimesCircle, faUserCog } from '@fortawesome/free-solid-svg-icons';
import BaseModal from '@/components/ui/BaseModal';
import userService from '../services/userService';
import { 
  UserWithId, 
  createUserDTO,
  USER_STATES, 
  USER_ROLES,
  ROLE_NAMES,
  isUserPending, 
  isUserApproved, 
  isUserRejected,
  refreshUserData 
} from '../utils/userUtils';

interface ApprovalModalProps {
  user: UserWithId | null;
  isOpen: boolean;
  onClose: () => void;
  onUserUpdated?: () => void;
}

export default function ApprovalModal({ user, isOpen, onClose, onUserUpdated }: ApprovalModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number>(USER_ROLES.NO_SOCIO);

  // Early return si no hay usuario
  if (!user) return null;

  console.log('ApprovalModal - Usuario recibido:', user);
  console.log('ApprovalModal - usuEstado:', user.usuEstado);
  console.log('ApprovalModal - id_rol:', user.id_rol);

  const isPending = isUserPending(user);
  const isApproved = isUserApproved(user);
  const isRejected = isUserRejected(user);
  
  console.log('ApprovalModal - isPending:', isPending);
  console.log('ApprovalModal - isApproved:', isApproved);
  console.log('ApprovalModal - isRejected:', isRejected);

  const handleApprove = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      await userService.approve(user, selectedRole);
      refreshUserData(onUserUpdated);
      onClose();
    } catch (error: any) {
      console.error('Error al aprobar usuario:', error);
      alert('Error al aprobar el usuario. Por favor, intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      await userService.reject(user);
      refreshUserData(onUserUpdated);
      onClose();
    } catch (error: any) {
      console.error('Error al rechazar usuario:', error);
      alert('Error al rechazar el usuario. Por favor, intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BaseModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Gestión de Usuario"
      icon={faUserCog}
      iconColor="text-blue-500"
      maxWidth="md"
    >
      {user && (
        <div className="space-y-4">
          {/* Información del usuario */}
          <div className="bg-gray-50 p-4 rounded-xl">
            <h4 className="font-semibold text-gray-800 mb-2">Información del Usuario</h4>
            <p className="text-gray-700"><strong>Nombre:</strong> {user.priNombre} {user.priApellido}</p>
            <p className="text-gray-700"><strong>Email:</strong> {user.mail}</p>
            <p className="text-gray-700"><strong>Documento:</strong> {user.nroDocumento}</p>
          </div>

          {/* Estado actual */}
          <div className="flex items-center space-x-2">
            <span className="text-gray-800 font-semibold">Estado actual:</span>
            {isPending && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                <FontAwesomeIcon icon={faClock} className="w-3 h-3 mr-2" />
                Pendiente de Verificación
              </span>
            )}
            {isApproved && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                <FontAwesomeIcon icon={faCheckCircle} className="w-3 h-3 mr-2" />
                Aprobado
              </span>
            )}
            {isRejected && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                <FontAwesomeIcon icon={faTimesCircle} className="w-3 h-3 mr-2" />
                Rechazado
              </span>
            )}
          </div>

          {/* Selector de rol si está pendiente */}
          {isPending && (
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-800">
                Seleccionar Rol para Aprobación:
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(Number(e.target.value))}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
              >
                <option value={USER_ROLES.SOCIO}>{ROLE_NAMES[USER_ROLES.SOCIO]}</option>
                <option value={USER_ROLES.NO_SOCIO}>{ROLE_NAMES[USER_ROLES.NO_SOCIO]}</option>
                <option value={USER_ROLES.AUX_ADMIN}>{ROLE_NAMES[USER_ROLES.AUX_ADMIN]}</option>
              </select>
            </div>
          )}

          {/* Botones de acción */}
          <div className="flex space-x-3 pt-4">
            {isPending && (
              <>
                <button
                  type="button"
                  onClick={handleApprove}
                  disabled={isLoading}
                  className="flex-1 bg-green-600 text-white px-4 py-3 rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors duration-200"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Procesando...
                    </span>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faCheck} className="w-4 h-4 mr-2" />
                      Aprobar Usuario
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReject}
                  disabled={isLoading}
                  className="flex-1 bg-red-600 text-white px-4 py-3 rounded-xl hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors duration-200"
                >
                  <FontAwesomeIcon icon={faTimes} className="w-4 h-4 mr-2" />
                  Rechazar Usuario
                </button>
              </>
            )}
            
            {!isPending && (
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-gray-600 text-white px-4 py-3 rounded-xl hover:bg-gray-700 font-medium transition-colors duration-200"
              >
                Cerrar
              </button>
            )}
          </div>
        </div>
      )}
    </BaseModal>
  );
}