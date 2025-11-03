// Componente ABM Manager - Versión inicial simple
'use client';

import { useState } from 'react';
import DataTable from './DataTable';
import Pagination from './Pagination';
import type { ABMConfig } from '@/types/abm';
import { useABM } from '@/hooks/useABM';

interface ABMManagerProps<T> {
  config: ABMConfig<T>;
}

export default function ABMManager<T extends { id: string | number }>({ 
  config 
}: ABMManagerProps<T>) {
  const {
    paginatedData,
    filteredData,
    loading,
    error,
    pagination,
    filters,
    setSearch,
    setSort,
    setPage,
    setPageSize,
    openModal,
    deleteItem
  } = useABM(config);
  

  const handleEdit = (item: T) => {
    openModal('edit', item);
  };

  const handleView = (item: T) => {
    openModal('view', item);
  };

  const handleCreate = () => {
    openModal('create');
  };

  const handleDelete = (item: T) => {
    deleteItem(item.id);
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Tabla principal */}
      <DataTable
        data={paginatedData}
        columns={config.columns}
        loading={loading}
        title={config.title}
        searchValue={filters.search}
        onSearchChange={config.allowSearch !== false ? setSearch : undefined}
        searchPlaceholder={config.searchPlaceholder}
        sortBy={filters.sortBy}
        sortOrder={filters.sortOrder}
        onSort={setSort}
        onEdit={config.actions?.edit !== false ? handleEdit : undefined}
        onDelete={config.actions?.delete !== false ? handleDelete : undefined}
        onView={config.actions?.view !== false ? handleView : undefined}
        onCreate={config.actions?.create !== false ? handleCreate : undefined}
        customActions={config.actions?.custom || []}
        showActions={
          config.actions?.edit !== false || 
          config.actions?.delete !== false ||
          ((config.actions?.custom || []).length > 0)
        }
        showCreate={config.actions?.create !== false}
      />

      {/* Paginación */}
      {config.allowPagination !== false && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          pageSize={pagination.pageSize}
          totalItems={filteredData.length}
          onPageSizeChange={setPageSize}
        />
      )}

      {/* TODO: Modal para formularios - se implementará después */}
      {/* {isModalOpen && (
        <FormModal 
          isOpen={isModalOpen}
          mode={modalMode}
          fields={config.formFields}
          initialData={selectedItem}
          onSave={modalMode === 'create' ? createItem : updateItem}
          onClose={closeModal}
        />
      )} */}
    </div>
  );
}