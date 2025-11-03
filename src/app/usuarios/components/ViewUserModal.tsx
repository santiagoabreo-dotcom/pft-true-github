'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faUserCheck, faIdCard, faMapMarkerAlt, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import BaseModal from '@/components/ui/BaseModal';
import { UserWithId, ROLE_NAMES } from '../utils/userUtils';

interface ViewUserModalProps {
  user: UserWithId | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ViewUserModal({ user, isOpen, onClose }: ViewUserModalProps) {
  if (!user) return null;

  const InfoSection = ({ title, icon, iconColor, children }: {
    title: string;
    icon: any;
    iconColor: string;
    children: React.ReactNode;
  }) => (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <FontAwesomeIcon icon={icon} className={iconColor} />
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children}
      </div>
    </div>
  );

  const InfoField = ({ label, value }: { label: string; value: string | number }) => (
    <div>
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900">{value || 'No especificado'}</dd>
    </div>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Detalles del Usuario"
      icon={faEye}
      iconColor="text-blue-500"
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Información personal */}
        <InfoSection 
          title="Información Personal" 
          icon={faUserCheck} 
          iconColor="text-green-500"
        >
          <InfoField label="Primer Nombre" value={user.priNombre} />
          <InfoField label="Segundo Nombre" value={user.segNombre || 'No especificado'} />
          <InfoField label="Primer Apellido" value={user.priApellido} />
          <InfoField label="Segundo Apellido" value={user.segApellido || 'No especificado'} />
          <InfoField label="Fecha de Nacimiento" value={user.fecNacimiento || 'No especificada'} />
          <div>
            <dt className="text-sm font-medium text-gray-500">Rol</dt>
            <dd className="mt-1">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                user.id_rol === 1 ? 'bg-purple-100 text-purple-800' :
                user.id_rol === 2 ? 'bg-blue-100 text-blue-800' :
                user.id_rol === 3 ? 'bg-green-100 text-green-800' :
                user.id_rol === 5 ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {ROLE_NAMES[user.id_rol as keyof typeof ROLE_NAMES] || 'Desconocido'}
              </span>
            </dd>
          </div>
        </InfoSection>

        {/* Información de contacto */}
        <InfoSection 
          title="Información de Contacto" 
          icon={faEnvelope} 
          iconColor="text-blue-500"
        >
          <InfoField label="Email" value={user.mail} />
          <InfoField label="Número de Socio" value={user.nroSocio || 'No asignado'} />
        </InfoSection>

        {/* Información de documento */}
        <InfoSection 
          title="Documentación" 
          icon={faIdCard} 
          iconColor="text-indigo-500"
        >
          <InfoField label="Tipo de Documento" value={user.tipoDoc} />
          <InfoField label="Número de Documento" value={user.nroDocumento} />
        </InfoSection>

        {/* Información de dirección */}
        <InfoSection 
          title="Dirección" 
          icon={faMapMarkerAlt} 
          iconColor="text-red-500"
        >
          <InfoField label="Calle" value={user.calle || 'No especificada'} />
          <InfoField label="Número de Puerta" value={user.nroPuerta || 'No especificado'} />
          <InfoField label="Apartamento" value={user.nroApartamento || 'No especificado'} />
          <InfoField label="Código Postal" value={user.codPostal || 'No especificado'} />
          <InfoField label="Bis" value={user.bis ? 'Sí' : 'No'} />
          <InfoField label="ID Ciudad" value={user.idCiudad || 'No especificada'} />
        </InfoSection>

        {/* Estado del usuario */}
        <div className="bg-gray-50 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Estado del Usuario:</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              user.usuEstado === 'ACTIVO' ? 'bg-green-100 text-green-800' :
              user.usuEstado === 'INACTIVO' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {user.usuEstado}
            </span>
          </div>
        </div>
      </div>
    </BaseModal>
  );
}