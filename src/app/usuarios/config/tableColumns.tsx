import type { ColumnConfig } from '@/types/abm';
import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM
type UserWithId = User & { id: string | number };

// Configuración de columnas para la tabla de usuarios
export const userColumns: ColumnConfig<UserWithId>[] = [
  {
    key: 'nroSocio',
    label: 'Nº Socio',
    type: 'number',
    width: 'w-24',
    sortable: true,
    render: (value) => {
      if (value === null || value === undefined || value === 0) {
        return 'N/A';
      }
      return String(value).padStart(2, '0');
    }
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
        roleName === 'Sin Verificar' ? 'bg-yellow-100 text-yellow-800 animate-pulse' :
        'bg-gray-100 text-gray-800';
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {roleName}
        </span>
      );
    }
  }
];