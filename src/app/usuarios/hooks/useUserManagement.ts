'use client';

import { useState } from 'react';
import userService from '../services/userService';
import type { UserWithId } from '@/types';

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
      await userService.delete(Number(deleteUser.idUsuario));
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