import { faEye, faEdit, faTrash, faUserCheck, faCheck } from '@fortawesome/free-solid-svg-icons';
import type { ActionButton } from '@/types/abm';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

export function createUserActions(
  handleViewUser: (user: UserWithId) => void,
  handleEditUser: (user: UserWithId) => void,
  handleLogicalDelete: (user: UserWithId) => void,
  openApprovalModal: (user: UserWithId) => void
): ActionButton[] {
  return [
    // Botón Ver - Siempre presente para todos los usuarios
    {
      key: 'view-user',
      label: 'Ver',
      icon: faEye,
      color: 'primary',
      onClick: (user) => {
        handleViewUser(user);
      }
    },
    // Botón Editar - Siempre presente para todos los usuarios
    {
      key: 'edit-user',
      label: 'Editar',
      icon: faEdit,
      color: 'info',
      onClick: (user) => {
        handleEditUser(user);
      }
    },
    // Botón Eliminar (baja lógica) - Siempre presente para todos los usuarios
    {
      key: 'logical-delete',
      label: 'Eliminar',
      icon: faTrash,
      color: 'danger',
      onClick: (user) => {
        handleLogicalDelete(user);
      }
    },
    // Botón Aprobación - Para usuarios pendientes (amarillo)
    {
      key: 'approve-pending',
      label: 'Aprobar',
      icon: faUserCheck,
      color: 'warning',
      condition: (user) => user.id_rol === 5,
      onClick: (user) => {
        openApprovalModal(user);
      }
    },
    // Botón Aprobación - Para usuarios ya aprobados (gris y no clickeable)
    {
      key: 'view-approved',
      label: 'Aprobado',
      icon: faUserCheck,
      color: 'secondary',
      condition: (user) => user.id_rol !== 5,
      disabled: true,
      onClick: (user) => {
        // No hace nada - botón deshabilitado
      }
    }
  ];
}