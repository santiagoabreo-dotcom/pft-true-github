// Página de gestión de usuarios - ASUR
'use client';

import ABMManager from '@/components/crud/ABMManager';
import { usuariosApi } from '@/lib/api';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import type { User } from '@/types';
import type { ABMConfig, ColumnConfig, FormField } from '@/types/abm';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

// Configuración de columnas para la tabla de usuarios
const columns: ColumnConfig<UserWithId>[] = [
  {
    key: 'nroSocio',
    label: 'Nº Socio',
    type: 'number',
    width: 'w-24',
    sortable: true,
    render: (value) => value || '-'
  },
  {
    key: 'nroDocumento',
    label: 'Documento',
    type: 'text',
    sortable: true,
    searchable: true,
    render: (value) => value || 'Sin documento'
  },
  {
    key: 'priNombre',
    label: 'Nombre',
    type: 'text',
    sortable: true,
    searchable: true,
    render: (value, row) => {
      const nombre = row.priNombre || '';
      const segNombre = row.segNombre || '';
      return `${nombre} ${segNombre}`.trim() || 'Sin nombre';
    }
  },
  {
    key: 'priApellido',
    label: 'Apellido',
    type: 'text',
    sortable: true,
    searchable: true,
    render: (value, row) => {
      const apellido = row.priApellido || '';
      const segApellido = row.segApellido || '';
      return `${apellido} ${segApellido}`.trim() || 'Sin apellido';
    }
  },
  {
    key: 'mail',
    label: 'Email',
    type: 'email',
    sortable: true,
    searchable: true
  },
  {
    key: 'usuEstado',
    label: 'Estado',
    type: 'text',
    sortable: true,
    render: (value) => {
      const estado = value || 'DESCONOCIDO';
      const colorClass = 
        estado === 'ACTIVO' ? 'bg-green-100 text-green-800' :
        estado === 'INACTIVO' ? 'bg-red-100 text-red-800' :
        'bg-yellow-100 text-yellow-800';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {estado}
        </span>
      );
    }
  },
  {
    key: 'id_rol',
    label: 'Rol',
    type: 'text',
    sortable: true,
    render: (value) => {
      const roleNames: Record<number, string> = {
        1: 'Admin',
        2: 'Aux Admin',
        3: 'Socio',
        4: 'No Socio',
        5: 'Sin Verificar'
      };
      
      const roleName = roleNames[value as number] || 'Desconocido';
      const colorClass = 
        roleName === 'Admin' ? 'bg-purple-100 text-purple-800' :
        roleName === 'Aux Admin' ? 'bg-blue-100 text-blue-800' :
        roleName === 'Socio' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {roleName}
        </span>
      );
    }
  }
];

// Configuración de campos del formulario
const formFields: FormField<UserWithId>[] = [
  {
    key: 'nroDocumento',
    label: 'Nº Documento',
    type: 'text',
    required: true,
    placeholder: '12345678'
  },
  {
    key: 'tipoDoc',
    label: 'Tipo Documento',
    type: 'select',
    required: true,
    options: [
      { label: 'Cédula de Identidad', value: 'CI' },
      { label: 'Documento Nacional', value: 'DNI' },
      { label: 'Pasaporte', value: 'PASAPORTE' },
      { label: 'Otro', value: 'OTRO' }
    ]
  },
  {
    key: 'priNombre',
    label: 'Primer Nombre',
    type: 'text',
    required: true,
    placeholder: 'Juan'
  },
  {
    key: 'segNombre',
    label: 'Segundo Nombre',
    type: 'text',
    placeholder: 'Carlos'
  },
  {
    key: 'priApellido',
    label: 'Primer Apellido',
    type: 'text',
    required: true,
    placeholder: 'Pérez'
  },
  {
    key: 'segApellido',
    label: 'Segundo Apellido',
    type: 'text',
    placeholder: 'García'
  },
  {
    key: 'fecNacimiento',
    label: 'Fecha Nacimiento',
    type: 'date',
    required: true
  },
  {
    key: 'mail',
    label: 'Email',
    type: 'email',
    required: true,
    placeholder: 'usuario@asur.org.uy'
  },
  {
    key: 'calle',
    label: 'Calle',
    type: 'text',
    required: true,
    placeholder: 'Av. 18 de Julio'
  },
  {
    key: 'nroPuerta',
    label: 'Nº Puerta',
    type: 'text',
    required: true,
    placeholder: '1234'
  },
  {
    key: 'nroApartamento',
    label: 'Nº Apartamento',
    type: 'text',
    placeholder: '3A'
  },
  {
    key: 'bis',
    label: 'Bis',
    type: 'checkbox',
    defaultValue: false
  },
  {
    key: 'codPostal',
    label: 'Código Postal',
    type: 'text',
    placeholder: '11200'
  },
  {
    key: 'id_rol',
    label: 'Rol',
    type: 'select',
    required: true,
    options: [
      { label: 'Administrador', value: 1 },
      { label: 'Auxiliar Administrativo', value: 2 },
      { label: 'Socio', value: 3 },
      { label: 'No Socio', value: 4 },
      { label: 'Sin Verificar', value: 5 }
    ]
  },
  {
    key: 'usuEstado',
    label: 'Estado Usuario',
    type: 'select',
    required: true,
    options: [
      { label: 'Activo', value: 'ACTIVO' },
      { label: 'Inactivo', value: 'INACTIVO' },
      { label: 'Sin Validar', value: 'SIN VALIDAR' }
    ],
    defaultValue: 'SIN VALIDAR'
  }
];

// Adaptador para que la API existente funcione con el ABM
const usuariosApiAdapter = {
  list: async () => {
    console.log('Llamando a usuariosApi.listar()...');
    try {
      const response = await usuariosApi.listar();
      console.log('Respuesta de API usuarios:', response);
      
      // Agregar campo id para compatibilidad con ABM
      const dataWithId = response.data.map((user: User) => ({
        ...user,
        id: user.idUsuario
      }));
      
      console.log('Datos procesados para ABM:', dataWithId);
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

// Configuración completa del ABM para usuarios
const usuariosConfig: ABMConfig<UserWithId> = {
  title: 'Gestión de Usuarios',
  columns,
  formFields,
  api: usuariosApiAdapter,
  searchPlaceholder: 'Buscar por documento, nombre o email...',
  pageSize: 10,
  allowSearch: true,
  allowPagination: true,
  actions: {
    create: true,
    edit: true,
    delete: true,
    custom: [
      {
        key: 'verify-user',
        label: 'Verificar',
        icon: faCheckCircle,
        color: 'success',
        condition: (user) => user.usuEstado !== 'ACTIVO', // Solo mostrar si no está activo
        onClick: (user) => {
          // Aquí se implementaría la lógica para verificar usuario
          alert(`Verificando usuario ${user.priNombre} ${user.priApellido}`);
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