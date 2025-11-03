// Página de gestión de usuarios - ASUR
'use client';

import { useState } from 'react';
import ABMManager from '@/components/crud/ABMManager';
import { usuariosApi } from '@/lib/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCheck } from '@fortawesome/free-solid-svg-icons';
import type { User } from '@/types';
import type { ABMConfig } from '@/types/abm';

// Componentes extraídos
import ViewUserModal from './components/ViewUserModal';
import EditUserModal from './components/EditUserModal';
import ApprovalModal from './components/ApprovalModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';

// Configuraciones extraídas
import { userColumns } from './config/tableColumns';
import { userFormFields } from './config/formFields';
import { createUserActions } from './config/userActions';

// Hook personalizado
import { useUserManagement } from './hooks/useUserManagement';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

// Adaptador de API para usuarios
const usuariosApiAdapter = {
  list: async () => {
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
  // Estado para forzar re-render de la tabla
  const [refreshKey, setRefreshKey] = useState(0);
  
  // Función para refrescar los datos
  const handleDataRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };
  
  // Usar el hook personalizado para la gestión de usuarios
  const userManagement = useUserManagement(handleDataRefresh);

  // Configuración completa del ABM para usuarios
  const usuariosConfig: ABMConfig<UserWithId> = {
    title: 'Gestión de Usuarios',
    columns: userColumns,
    formFields: userFormFields,
    api: usuariosApiAdapter,
    searchPlaceholder: 'Buscar por documento, nombre o email...',
    pageSize: 10,
    allowSearch: true,
    allowPagination: true,
    actions: {
      create: false,
      edit: false,
      delete: false,
      view: false, // Deshabilitamos el view del ABM para usar nuestro custom
      custom: createUserActions(
        userManagement.handleViewUser,
        userManagement.handleEditUser,
        userManagement.handleLogicalDelete,
        userManagement.openApprovalModal
      )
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
      <ABMManager key={refreshKey} config={usuariosConfig} />
      
      {/* Modal de vista de usuario */}
      <ViewUserModal 
        user={userManagement.viewUser}
        isOpen={userManagement.isViewModalOpen}
        onClose={userManagement.closeViewModal}
      />
      
      {/* Modal de edición de usuario */}
      <EditUserModal 
        user={userManagement.editUser}
        isOpen={userManagement.isEditModalOpen}
        onClose={userManagement.closeEditModal}
      />
      
      {/* Modal de aprobación */}
      <ApprovalModal 
        user={userManagement.modalUser}
        isOpen={userManagement.isModalOpen}
        onClose={userManagement.closeModal}
        onUserUpdated={handleDataRefresh}
      />
      
      {/* Modal de confirmación de eliminación */}
      <DeleteConfirmModal 
        user={userManagement.deleteUser}
        isOpen={userManagement.isDeleteModalOpen}
        onClose={userManagement.closeDeleteModal}
        onConfirm={userManagement.confirmLogicalDelete}
        isLoading={userManagement.isDeleting}
      />
    </div>
  );
}