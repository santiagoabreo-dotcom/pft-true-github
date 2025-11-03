'use client';

import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import BaseModal from '@/components/ui/BaseModal';
import userService from '../services/userService';
import { UserWithId, createUserDTO, refreshUserData } from '../utils/userUtils';

interface EditUserModalProps {
  user: UserWithId | null;
  isOpen: boolean;
  onClose: () => void;
  onUserUpdated?: () => void;
}

export default function EditUserModal({ user, isOpen, onClose, onUserUpdated }: EditUserModalProps) {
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

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Combinar datos originales con cambios del formulario
      const updatedUser = { ...user, ...formData };
      const updateData = createUserDTO(updatedUser, {
        idPerfil: updatedUser.id_rol // Importante: usar id_rol como idPerfil
      });
      
      await userService.update(Number(user.idUsuario), updateData);
      refreshUserData(onUserUpdated);
      onClose();
    } catch (error: any) {
      console.error('Error al actualizar usuario:', error);
      alert('Error al actualizar el usuario. Por favor, intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof UserWithId, value: string | boolean | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const FormField = ({ 
    label, 
    field, 
    type = 'text', 
    required = false 
  }: { 
    label: string; 
    field: keyof UserWithId; 
    type?: string; 
    required?: boolean; 
  }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {type === 'select' ? (
        <select
          value={formData[field] as string || ''}
          onChange={(e) => handleInputChange(field, e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
          required={required}
        >
          <option value="">Seleccionar...</option>
          <option value="CI">Cédula de Identidad</option>
          <option value="PASAPORTE">Pasaporte</option>
        </select>
      ) : type === 'checkbox' ? (
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData[field] as boolean || false}
            onChange={(e) => handleInputChange(field, e.target.checked)}
            className="mr-2"
          />
          <span className="text-gray-700">Sí</span>
        </label>
      ) : (
        <input
          type={type}
          value={formData[field] as string || ''}
          onChange={(e) => handleInputChange(field, e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
          required={required}
        />
      )}
    </div>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Editar Usuario"
      icon={faEdit}
      iconColor="text-blue-500"
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Personal */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Personal</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Primer Nombre" field="priNombre" required />
            <FormField label="Segundo Nombre" field="segNombre" />
            <FormField label="Primer Apellido" field="priApellido" required />
            <FormField label="Segundo Apellido" field="segApellido" />
            <FormField label="Fecha de Nacimiento" field="fecNacimiento" type="date" />
            <FormField label="Email" field="mail" type="email" required />
          </div>
        </div>

        {/* Documentación */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Documentación</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Tipo de Documento" field="tipoDoc" type="select" required />
            <FormField label="Número de Documento" field="nroDocumento" required />
          </div>
        </div>

        {/* Dirección */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Dirección</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Calle" field="calle" />
            <FormField label="Número de Puerta" field="nroPuerta" />
            <FormField label="Apartamento" field="nroApartamento" />
            <FormField label="Código Postal" field="codPostal" />
            <div className="md:col-span-2">
              <FormField label="Bis" field="bis" type="checkbox" />
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 font-medium transition-colors duration-200"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors duration-200"
          >
            {isLoading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </BaseModal>
  );
}