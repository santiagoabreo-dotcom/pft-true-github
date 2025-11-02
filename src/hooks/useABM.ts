// Hook para manejar operaciones ABM genéricas
import { useState, useEffect, useMemo } from 'react';
import type { ABMConfig, ABMState, PaginationConfig, FilterConfig } from '@/types/abm';

export function useABM<T extends { id: string | number }>(config: ABMConfig<T>) {
  const [state, setState] = useState<ABMState<T>>({
    data: [],
    loading: false,
    error: null,
    isModalOpen: false,
    modalMode: 'create',
    selectedItem: null,
    pagination: {
      page: 1,
      pageSize: config.pageSize || 10,
      total: 0,
      totalPages: 0
    },
    filters: {
      search: '',
      sortBy: undefined,
      sortOrder: 'asc'
    }
  });

  // Cargar datos
  const loadData = async () => {
    console.log('useABM.loadData() iniciando...');
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      console.log('Llamando a config.api.list()');
      const response = await config.api.list();
      console.log('Respuesta recibida:', response);
      
      setState(prev => ({
        ...prev,
        data: response.data,
        loading: false,
        pagination: {
          ...prev.pagination,
          total: response.data.length,
          totalPages: Math.ceil(response.data.length / prev.pagination.pageSize)
        }
      }));
      
      console.log('Estado actualizado, total de registros:', response.data.length);
    } catch (error) {
      // Mostrar tabla vacía cuando no hay conexión API
      // eslint-disable-next-line no-console
      console.warn('No se pudo conectar a la API, mostrando tabla vacía:', error);
      setState(prev => ({
        ...prev,
        data: [],
        loading: false,
        error: null, // No mostrar error, solo tabla vacía
        pagination: {
          ...prev.pagination,
          total: 0,
          totalPages: 0
        }
      }));
    }
  };

  // Filtrar y paginar datos
  const filteredData = useMemo(() => {
    let filtered = [...state.data];

    // Aplicar búsqueda
    if (state.filters.search) {
      const searchLower = state.filters.search.toLowerCase();
      filtered = filtered.filter(item => {
        return config.columns.some(column => {
          if (column.searchable === false) return false;
          const value = item[column.key];
          return String(value).toLowerCase().includes(searchLower);
        });
      });
    }

    // Aplicar ordenamiento
    if (state.filters.sortBy) {
      filtered.sort((a, b) => {
        const aVal = a[state.filters.sortBy as keyof T];
        const bVal = b[state.filters.sortBy as keyof T];
        
        if (aVal < bVal) return state.filters.sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return state.filters.sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [state.data, state.filters, config.columns]);

  // Datos paginados
  const paginatedData = useMemo(() => {
    if (!config.allowPagination) return filteredData;
    
    const startIndex = (state.pagination.page - 1) * state.pagination.pageSize;
    const endIndex = startIndex + state.pagination.pageSize;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, state.pagination, config.allowPagination]);

  // Actualizar paginación cuando cambian los filtros
  useEffect(() => {
    setState(prev => ({
      ...prev,
      pagination: {
        ...prev.pagination,
        total: filteredData.length,
        totalPages: Math.ceil(filteredData.length / prev.pagination.pageSize),
        page: 1 // Resetear a primera página
      }
    }));
  }, [filteredData.length]);

  // Operaciones CRUD
  const createItem = async (data: Partial<T>) => {
    setState(prev => ({ ...prev, loading: true }));
    try {
      await config.api.create(data);
      await loadData();
      closeModal();
    } catch (error) {
      const errMsg = (error as any)?.response?.data?.message || (error as any)?.message || 'Error al crear';
      // eslint-disable-next-line no-console
      console.error('useABM.createItem error:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: String(errMsg)
      }));
      throw error;
    }
  };

  const updateItem = async (id: string | number, data: Partial<T>) => {
    setState(prev => ({ ...prev, loading: true }));
    try {
      await config.api.update(id, data);
      await loadData();
      closeModal();
    } catch (error) {
      const errMsg = (error as any)?.response?.data?.message || (error as any)?.message || 'Error al actualizar';
      // eslint-disable-next-line no-console
      console.error('useABM.updateItem error:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: String(errMsg)
      }));
      throw error;
    }
  };

  const deleteItem = async (id: string | number) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
      return;
    }
    
    setState(prev => ({ ...prev, loading: true }));
    try {
      await config.api.delete(id);
      await loadData();
    } catch (error) {
      const errMsg = (error as any)?.response?.data?.message || (error as any)?.message || 'Error al eliminar';
      // eslint-disable-next-line no-console
      console.error('useABM.deleteItem error:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: String(errMsg)
      }));
    }
  };

  // Controles de modal
  const openModal = (mode: 'create' | 'edit' | 'view', item?: T) => {
    setState(prev => ({
      ...prev,
      isModalOpen: true,
      modalMode: mode,
      selectedItem: item || null
    }));
  };

  const closeModal = () => {
    setState(prev => ({
      ...prev,
      isModalOpen: false,
      modalMode: 'create',
      selectedItem: null,
      error: null
    }));
  };

  // Controles de filtros
  const setSearch = (search: string) => {
    setState(prev => ({
      ...prev,
      filters: { ...prev.filters, search }
    }));
  };

  const setSort = (sortBy: string, sortOrder: 'asc' | 'desc') => {
    setState(prev => ({
      ...prev,
      filters: { ...prev.filters, sortBy, sortOrder }
    }));
  };

  const setPage = (page: number) => {
    setState(prev => ({
      ...prev,
      pagination: { ...prev.pagination, page }
    }));
  };

  const setPageSize = (pageSize: number) => {
    setState(prev => ({
      ...prev,
      pagination: { 
        ...prev.pagination, 
        pageSize,
        totalPages: Math.ceil(filteredData.length / pageSize),
        page: 1
      }
    }));
  };

  // Cargar datos al inicializar
  useEffect(() => {
    loadData();
  }, []);

  return {
    // Estado
    ...state,
    filteredData,
    paginatedData,
    
    // Operaciones CRUD
    createItem,
    updateItem,
    deleteItem,
    loadData,
    
    // Controles de modal
    openModal,
    closeModal,
    
    // Controles de filtros y paginación
    setSearch,
    setSort,
    setPage,
    setPageSize
  };
}