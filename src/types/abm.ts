// Tipos para componente ABM genérico - ASUR

export interface ColumnConfig<T = any> {
  key: keyof T;
  label: string;
  type?: 'text' | 'number' | 'date' | 'boolean' | 'email' | 'select' | 'custom';
  sortable?: boolean;
  searchable?: boolean;
  width?: string;
  render?: (value: any, row: T) => React.ReactNode;
  options?: { label: string; value: any }[]; // Para tipo select
}

export interface FormField<T = any> {
  key: keyof T;
  label: string;
  type: 'text' | 'number' | 'email' | 'password' | 'textarea' | 'select' | 'date' | 'checkbox';
  required?: boolean;
  placeholder?: string;
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    custom?: (value: any) => string | null;
  };
  options?: { label: string; value: any }[]; // Para tipo select
  disabled?: boolean;
  defaultValue?: any;
}

export interface ActionButton {
  key: string;
  label: string;
  icon?: any; // FontAwesome icon
  color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  onClick: (row: any) => void;
  condition?: (row: any) => boolean; // Mostrar solo si se cumple condición
  disabled?: boolean | ((row: any) => boolean); // Deshabilitar botón
}

export interface ABMConfig<T = any> {
  // Configuración de tabla
  columns: ColumnConfig<T>[];
  
  // Configuración de formulario
  formFields: FormField<T>[];
  
  // Configuración de acciones
  actions?: {
    create?: boolean;
    edit?: boolean;
    delete?: boolean;
    view?: boolean;
    custom?: ActionButton[];
  };
  
  // Configuración de API
  api: {
    list: () => Promise<{ data: T[] }>;
    create: (data: Partial<T>) => Promise<{ data: T }>;
    update: (id: string | number, data: Partial<T>) => Promise<{ data: T }>;
    delete: (id: string | number) => Promise<void>;
  };
  
  // Configuración adicional
  title: string;
  searchPlaceholder?: string;
  pageSize?: number;
  allowSearch?: boolean;
  allowPagination?: boolean;
  modalSize?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface FilterConfig {
  search: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ABMState<T = any> {
  data: T[];
  loading: boolean;
  error: string | null;
  isModalOpen: boolean;
  modalMode: 'create' | 'edit' | 'view';
  selectedItem: T | null;
  pagination: PaginationConfig;
  filters: FilterConfig;
}