'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faClock, faCheckCircle, faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import { usuariosApi } from '@/lib/api';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

interface ApprovalModalProps {
  user: UserWithId | null;
  isOpen: boolean;
  onClose: () => void;
  onUserUpdated?: () => void; // Callback para refrescar los datos
}

export default function ApprovalModal({ user, isOpen, onClose, onUserUpdated }: ApprovalModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number>(4); // NO_SOCIO por defecto

  // Determinar el estado del usuario
  const isPending = user?.id_rol === 5; // SIN_VERIFICAR
  const isApproved = user && user.id_rol !== 5 && user.usuEstado === 'ACTIVO';
  const isRejected = user?.usuEstado === 'INACTIVO';

  const handleApprove = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      // Crear el DTO en el formato que espera el backend
      const updateData = {
        nroDocumento: user.nroDocumento,
        priNombre: user.priNombre,
        segNombre: user.segNombre || '',
        priApellido: user.priApellido,
        segApellido: user.segApellido || '',
        tipoDoc: user.tipoDoc,
        fecNacimiento: user.fecNacimiento,
        email: user.mail, // Backend usa 'email', frontend usa 'mail'
        usuEstado: 'ACTIVO', // Cambiar estado a ACTIVO
        calle: user.calle,
        nroPuerta: user.nroPuerta,
        nroApartamento: user.nroApartamento || '',
        bis: user.bis || false,
        codPostal: user.codPostal || '',
        idCiudad: user.idCiudad || 1, // Valor por defecto
        idPerfil: user.idPerfil || 1, // Mantener el perfil original
        contrasena: 'temp123', // Contraseña temporal (requerida por el DTO)
        telefonos: [], // Lista vacía por defecto
        id_rol: selectedRole // IMPORTANTE: Campo separado para el rol seleccionado
      };
      
      await usuariosApi.actualizar(Number(user.idUsuario), updateData);
      
      // Refrescar los datos usando el callback si está disponible
      if (onUserUpdated) {
        onUserUpdated();
      } else {
        // Fallback a reload si no hay callback
        window.location.reload();
      }
      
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
      // Crear el DTO con estado INACTIVO para rechazar
      const updateData = {
        nroDocumento: user.nroDocumento,
        priNombre: user.priNombre,
        segNombre: user.segNombre || '',
        priApellido: user.priApellido,
        segApellido: user.segApellido || '',
        tipoDoc: user.tipoDoc,
        fecNacimiento: user.fecNacimiento,
        email: user.mail,
        usuEstado: 'INACTIVO', // Cambiar estado a INACTIVO
        calle: user.calle,
        nroPuerta: user.nroPuerta,
        nroApartamento: user.nroApartamento || '',
        bis: user.bis || false,
        codPostal: user.codPostal || '',
        idCiudad: user.idCiudad || 1,
        idPerfil: user.idPerfil || 5, // Mantener perfil actual o SIN_VERIFICAR si no tiene
        contrasena: 'temp123',
        telefonos: [],
        id_rol: 5 // Mantener como SIN_VERIFICAR al rechazar
      };
      
      await usuariosApi.actualizar(Number(user.idUsuario), updateData);
      
      // Refrescar los datos
      if (onUserUpdated) {
        onUserUpdated();
      } else {
        window.location.reload();
      }
      
      onClose();
    } catch (error: any) {
      console.error('Error al rechazar usuario:', error);
      alert('Error al rechazar el usuario. Por favor, intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              Gestión de Usuario
            </h3>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl"
            >
              ×
            </button>
          </div>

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
                    <option value={3}>Socio</option>
                    <option value={4}>No Socio</option>
                    <option value={2}>Auxiliar Administrativo</option>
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
        </div>
      </div>
    </div>
  );
}