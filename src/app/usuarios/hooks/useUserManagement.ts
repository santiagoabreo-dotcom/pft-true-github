'use client';

import { useState } from 'react';
import { usuariosApi } from '@/lib/api';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

export function useUserManagement(onDataRefresh?: () => void) {
  // Estados para modal de aprobación
  const [modalUser, setModalUser] = useState<UserWithId | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Estados para modal de vista
  const [viewUser, setViewUser] = useState<UserWithId | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  
  // Estados para modal de edición
  const [editUser, setEditUser] = useState<UserWithId | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Estados para modal de confirmación de eliminación
  const [deleteUser, setDeleteUser] = useState<UserWithId | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Funciones para modal de aprobación
  const openApprovalModal = (user: UserWithId) => {
    setModalUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalUser(null);
  };

  // Funciones para modal de vista
  const closeViewModal = () => {
    setIsViewModalOpen(false);
    setViewUser(null);
  };

  // Funciones para modal de edición
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditUser(null);
  };

  // Funciones para modal de eliminación
  const openDeleteModal = (user: UserWithId) => {
    setDeleteUser(user);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteUser(null);
  };

  // Función para confirmar eliminación lógica
  const confirmLogicalDelete = async () => {
    if (!deleteUser) return;
    
    setIsDeleting(true);
    try {
      // Crear el DTO en el formato que espera el backend
      const updateData = {
        nroDocumento: deleteUser.nroDocumento,
        priNombre: deleteUser.priNombre,
        segNombre: deleteUser.segNombre || '',
        priApellido: deleteUser.priApellido,
        segApellido: deleteUser.segApellido || '',
        tipoDoc: deleteUser.tipoDoc,
        fecNacimiento: deleteUser.fecNacimiento,
        email: deleteUser.mail, // Backend usa 'email', frontend usa 'mail'
        usuEstado: 'INACTIVO', // Cambiar estado a INACTIVO
        calle: deleteUser.calle,
        nroPuerta: deleteUser.nroPuerta,
        nroApartamento: deleteUser.nroApartamento || '',
        bis: deleteUser.bis || false,
        codPostal: deleteUser.codPostal || '',
        idCiudad: deleteUser.idCiudad || 1, // Valor por defecto
        idPerfil: deleteUser.idPerfil || 1, // Usar idPerfil real del usuario, no el rol
        contrasena: 'temp123', // Contraseña temporal (requerida por el DTO)
        id_rol: deleteUser.id_rol, // Mantener rol actual
        telefonos: [] // Lista vacía por defecto
      };
      
      await usuariosApi.actualizar(Number(deleteUser.idUsuario), updateData);
      alert('Usuario dado de baja exitosamente');
      
      // Refrescar los datos usando el callback si está disponible
      if (onDataRefresh) {
        onDataRefresh();
      } else {
        // Fallback a reload si no hay callback
        window.location.reload();
      }
    } catch (error) {
      console.error('Error al dar de baja al usuario:', error);
      alert('Error al dar de baja al usuario');
    } finally {
      setIsDeleting(false);
      closeDeleteModal();
    }
  };

  // Función para baja lógica (ahora solo abre el modal)
  const handleLogicalDelete = (user: UserWithId) => {
    openDeleteModal(user);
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

  return {
    // Estado modal de aprobación
    modalUser,
    isModalOpen,
    openApprovalModal,
    closeModal,
    
    // Estado modal de vista
    viewUser,
    isViewModalOpen,
    closeViewModal,
    
    // Estado modal de edición
    editUser,
    isEditModalOpen,
    closeEditModal,
    
    // Estado modal de eliminación
    deleteUser,
    isDeleteModalOpen,
    isDeleting,
    closeDeleteModal,
    confirmLogicalDelete,
    
    // Funciones de manejo
    handleLogicalDelete,
    handleEditUser,
    handleViewUser,
    
    // Función de refresh
    onDataRefresh
  };
}