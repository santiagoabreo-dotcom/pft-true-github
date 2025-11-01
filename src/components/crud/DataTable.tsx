// Componente DataTable genérico para ABM
'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSort, 
  faSortUp, 
  faSortDown, 
  faEdit, 
  faTrash, 
  faEye,
  faPlus,
  faSearch
} from '@fortawesome/free-solid-svg-icons';
import type { ColumnConfig, ActionButton } from '@/types/abm';

interface DataTableProps<T> {
  data: T[];
  columns: ColumnConfig<T>[];
  loading?: boolean;
  
  // Búsqueda
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  
  // Ordenamiento
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (column: string, order: 'asc' | 'desc') => void;
  
  // Acciones
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  onView?: (item: T) => void;
  onCreate?: () => void;
  customActions?: ActionButton[];
  
  // Configuración
  title?: string;
  showActions?: boolean;
  showCreate?: boolean;
}

export default function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Buscar...',
  sortBy,
  sortOrder = 'asc',
  onSort,
  onEdit,
  onDelete,
  onView,
  onCreate,
  customActions = [],
  title,
  showActions = true,
  showCreate = true
}: DataTableProps<T>) {

  const handleSort = (columnKey: string) => {
    if (!onSort) return;
    
    const newOrder = sortBy === columnKey && sortOrder === 'asc' ? 'desc' : 'asc';
    onSort(columnKey, newOrder);
  };

  const getSortIcon = (columnKey: string) => {
    if (sortBy !== columnKey) return faSort;
    return sortOrder === 'asc' ? faSortUp : faSortDown;
  };

  const renderCellValue = (column: ColumnConfig<T>, value: any, row: T) => {
    // Si hay render personalizado, usarlo
    if (column.render) {
      return column.render(value, row);
    }

    // Renderizado por tipo
    switch (column.type) {
      case 'boolean':
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {value ? 'Sí' : 'No'}
          </span>
        );
      
      case 'date':
        return value ? new Date(value).toLocaleDateString('es-UY') : '-';
      
      case 'email':
        return value ? (
          <a href={`mailto:${value}`} className="text-blue-600 hover:underline">
            {value}
          </a>
        ) : '-';
      
      default:
        return value || '-';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-4 sm:mb-0">
            {title && <h3 className="text-lg font-medium text-gray-900">{title}</h3>}
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
            {/* Búsqueda */}
            {onSearchChange && (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon={faSearch} className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}
            
            {/* Botón crear */}
            {showCreate && onCreate && (
              <button
                onClick={onCreate}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <FontAwesomeIcon icon={faPlus} className="h-4 w-4 mr-2" />
                Crear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                    column.width ? column.width : ''
                  } ${column.sortable !== false ? 'cursor-pointer hover:bg-gray-100' : ''}`}
                  onClick={() => column.sortable !== false && handleSort(String(column.key))}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.label}</span>
                    {column.sortable !== false && (
                      <FontAwesomeIcon 
                        icon={getSortIcon(String(column.key))} 
                        className="h-3 w-3 text-gray-400" 
                      />
                    )}
                  </div>
                </th>
              ))}
              {showActions && (
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              )}
            </tr>
          </thead>
          
          <tbody className="bg-white divide-y divide-gray-200">
            {data.length === 0 ? (
              <tr>
                <td 
                  colSpan={columns.length + (showActions ? 1 : 0)} 
                  className="px-6 py-12 text-center text-gray-500"
                >
                  No se encontraron resultados
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {columns.map((column) => (
                    <td key={String(column.key)} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {renderCellValue(column, row[column.key], row)}
                    </td>
                  ))}
                  
                  {showActions && (
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        {onView && (
                          <button
                            onClick={() => onView(row)}
                            className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                            title="Ver"
                          >
                            <FontAwesomeIcon icon={faEye} className="h-4 w-4" />
                          </button>
                        )}
                        
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50"
                            title="Editar"
                          >
                            <FontAwesomeIcon icon={faEdit} className="h-4 w-4" />
                          </button>
                        )}
                        
                        {onDelete && (
                          <button
                            onClick={() => onDelete(row)}
                            className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                            title="Eliminar"
                          >
                            <FontAwesomeIcon icon={faTrash} className="h-4 w-4" />
                          </button>
                        )}
                        
                        {/* Acciones personalizadas */}
                        {customActions.map((action) => {
                          if (action.condition && !action.condition(row)) return null;
                          
                          return (
                            <button
                              key={action.key}
                              onClick={() => action.onClick(row)}
                              className={`p-1 rounded hover:bg-${action.color}-50 text-${action.color}-600 hover:text-${action.color}-900`}
                              title={action.label}
                            >
                              {action.icon && <FontAwesomeIcon icon={action.icon} className="h-4 w-4" />}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}