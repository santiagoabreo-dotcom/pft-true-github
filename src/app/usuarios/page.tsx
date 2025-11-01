// Página de gestión de usuarios - ASUR
'use client';

import ABMManager from '@/components/crud/ABMManager';
import { usuariosApi } from '@/lib/api';
import type { User } from '@/types';
import type { ABMConfig, ColumnConfig, FormField } from '@/types/abm';

// Configuración de columnas para la tabla de usuarios
const columns: ColumnConfig<User>[] = [
  {
    key: 'id',
    label: 'ID',
    type: 'number',
    width: 'w-16',
    sortable: true
  },
  {
    key: 'nombre',
    label: 'Nombre',
    type: 'text',
    sortable: true,
    searchable: true
  },
  {
    key: 'email',
    label: 'Email',
    type: 'email',
    sortable: true,
    searchable: true
  },
  {
    key: 'idRol',
    label: 'Rol',
    type: 'text',
    sortable: true,
    render: (value) => {
      const roleNames: Record<number, string> = {
        1: 'Administrador',
        2: 'Coordinador',
        3: 'Miembro',
        4: 'Invitado'
      };
      
      const roleName = roleNames[value as number] || 'Desconocido';
      const colorClass = 
        roleName === 'Administrador' ? 'bg-purple-100 text-purple-800' :
        roleName === 'Coordinador' ? 'bg-blue-100 text-blue-800' :
        roleName === 'Miembro' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {roleName}
        </span>
      );
    }
  },
  {
    key: 'activo',
    label: 'Estado',
    type: 'boolean',
    sortable: true
  },
  {
    key: 'fechaCreacion',
    label: 'Fecha Creación',
    type: 'date',
    sortable: true
  }
];

// Configuración de campos del formulario
const formFields: FormField<User>[] = [
  {
    key: 'nombre',
    label: 'Nombre completo',
    type: 'text',
    required: true,
    placeholder: 'Ingrese el nombre completo'
  },
  {
    key: 'email',
    label: 'Email',
    type: 'email',
    required: true,
    placeholder: 'usuario@asur.org.uy'
  },
  {
    key: 'idRol',
    label: 'Rol',
    type: 'select',
    required: true,
    options: [
      { label: 'Administrador', value: 1 },
      { label: 'Coordinador', value: 2 },
      { label: 'Miembro', value: 3 },
      { label: 'Invitado', value: 4 }
    ]
  },
  {
    key: 'activo',
    label: 'Usuario activo',
    type: 'checkbox',
    defaultValue: true
  }
];

// Adaptador para que la API existente funcione con el ABM
const usuariosApiAdapter = {
  list: async () => {
    const response = await usuariosApi.listar();
    return { data: response.data };
  },
  
  create: async (data: Partial<User>) => {
    const response = await usuariosApi.crear(data);
    return { data: response.data };
  },
  
  update: async (id: string | number, data: Partial<User>) => {
    const response = await usuariosApi.actualizar(Number(id), data);
    return { data: response.data };
  },
  
  delete: async (id: string | number) => {
    await usuariosApi.eliminar(Number(id));
  }
};

// Configuración completa del ABM para usuarios
const usuariosConfig: ABMConfig<User> = {
  title: 'Gestión de Usuarios',
  columns,
  formFields,
  api: usuariosApiAdapter,
  searchPlaceholder: 'Buscar por nombre o email...',
  pageSize: 10,
  allowSearch: true,
  allowPagination: true,
  actions: {
    create: true,
    edit: true,
    delete: true,
    custom: [
      {
        key: 'toggle-status',
        label: 'Cambiar estado',
        color: 'warning',
        onClick: (user) => {
          // Aquí se implementaría la lógica para cambiar el estado
          alert(`Cambiando estado de ${user.nombre}`);
        }
      }
    ]
  }
};

export default function UsuariosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
        <p className="mt-2 text-gray-600">
          Administra los usuarios del sistema ASUR
        </p>
      </div>

      {/* ABM Component */}
      <ABMManager config={usuariosConfig} />
    </div>
  );
}