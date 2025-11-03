import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import BaseModal from '@/components/ui/BaseModal';

interface DeleteConfirmModalProps {
  user: { priNombre: string; priApellido: string } | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export default function DeleteConfirmModal({ 
  user, 
  isOpen, 
  onClose, 
  onConfirm, 
  isLoading = false 
}: DeleteConfirmModalProps) {
  if (!user) return null;

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmar Eliminación"
      icon={faExclamationTriangle}
      iconColor="text-red-600"
      maxWidth="sm"
    >
      <div className="text-center space-y-6">
        {/* Mensaje */}
        <div>
          <p className="text-gray-600 mb-2">
            ¿Está seguro de que desea dar de baja al usuario{' '}
            <span className="font-semibold text-gray-900">
              {user.priNombre} {user.priApellido}
            </span>?
          </p>
          <p className="text-sm text-gray-500">
            Esta acción cambiará el estado del usuario a INACTIVO.
          </p>
        </div>
        
        {/* Botones */}
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 disabled:opacity-50 font-medium transition-colors duration-200"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors duration-200"
          >
            {isLoading ? 'Eliminando...' : 'Eliminar'}
          </button>
        </div>
      </div>
    </BaseModal>
  );
}