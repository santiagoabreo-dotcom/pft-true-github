// Servicio centralizado para operaciones de usuarios
import { usuariosApi } from '@/lib/api';
import type { User, UserWithId } from '@/types';

// Interfaz para operaciones CRUD de usuarios
export interface UserService {
  // Operaciones básicas CRUD
  list(): Promise<{ data: UserWithId[] }>;
  get(id: number): Promise<{ data: User }>;
  create(userData: Partial<User>): Promise<{ data: User }>;
  update(id: number, userData: Partial<User>): Promise<{ data: User }>;
  delete(id: number): Promise<void>;
  
  // Operaciones específicas
  listPending(): Promise<{ data: User[] }>;
  approve(user: UserWithId, profileId: number): Promise<void>;
  reject(user: UserWithId): Promise<void>;
  
  // Utilidades
  createDTO(user: UserWithId, overrides?: Partial<any>): any;
  refreshData(callback?: () => void): void;
}

// Utilidad para crear DTO en formato backend
export function createUserDTO(user: UserWithId, overrides: Partial<any> = {}) {
  return {
    nroDocumento: user.nroDocumento,
    priNombre: user.priNombre,
    segNombre: user.segNombre || '',
    priApellido: user.priApellido,
    segApellido: user.segApellido || '',
    tipoDoc: user.tipoDoc,
    fecNacimiento: user.fecNacimiento,
    email: user.mail, // Backend usa 'email', frontend usa 'mail'
    usuEstado: user.usuEstado,
    calle: user.calle,
    nroPuerta: user.nroPuerta,
    nroApartamento: user.nroApartamento || '',
    bis: user.bis || false,
    codPostal: user.codPostal || '',
    idCiudad: user.idCiudad || 1,
    idPerfil: user.idPerfil || 1,
    contrasena: 'temp123', // Contraseña temporal requerida
    telefonos: [],
    id_rol: user.id_rol,
    ...overrides // Sobrescribir campos específicos
  };
}

// Estados de usuario comunes
export const USER_STATES = {
  PENDING: 'SIN VALIDAR', // Estado pendiente
  ACTIVE: 'ACTIVO',
  INACTIVE: 'INACTIVO'
} as const;

// Roles de usuario
export const USER_ROLES = {
  ADMIN: 1,
  AUX_ADMIN: 2,
  SOCIO: 3,
  NO_SOCIO: 4,
  SIN_VERIFICAR: 5
} as const;

// Mapeo de roles para display
export const ROLE_NAMES = {
  [USER_ROLES.ADMIN]: 'Admin',
  [USER_ROLES.AUX_ADMIN]: 'Auxiliar Admin',
  [USER_ROLES.SOCIO]: 'Socio',
  [USER_ROLES.NO_SOCIO]: 'No Socio',
  [USER_ROLES.SIN_VERIFICAR]: 'Sin Verificar'
} as const;

// Helpers para estados de usuario
export function isUserPending(user: User | null): boolean {
  console.log('isUserPending - user:', user);
  console.log('isUserPending - usuEstado:', user?.usuEstado);
  const result = user ? user.usuEstado === 'SIN VALIDAR' : false;
  console.log('isUserPending - result:', result);
  return result;
}

export function isUserApproved(user: User | null): boolean {
  return user ? user.usuEstado === 'ACTIVO' : false;
}

export function isUserRejected(user: User | null): boolean {
  return user ? user.usuEstado === 'INACTIVO' : false;
}

// Implementación del servicio de usuarios
export const userService: UserService = {
  // Cargar lista de usuarios con adaptación para ABM
  async list() {
    try {
      const response = await usuariosApi.listar();
      console.log('[UserService] Lista usuarios response:', response);
      
      // Agregar campo id para compatibilidad con ABM
      const dataWithId = response.data.map((user: User) => ({
        ...user,
        id: user.idUsuario
      }));
      
      return { data: dataWithId };
    } catch (error) {
      console.error('[UserService] Error al cargar usuarios:', error);
      throw error;
    }
  },

  // Obtener usuario específico
  async get(id: number) {
    try {
      const response = await usuariosApi.obtener(id);
      console.log('[UserService] Get usuario response:', response);
      return response;
    } catch (error) {
      console.error('[UserService] Error al obtener usuario:', error);
      throw error;
    }
  },

  // Crear nuevo usuario
  async create(userData: Partial<User>) {
    try {
      const response = await usuariosApi.crear(userData);
      console.log('[UserService] Create usuario response:', response);
      return response;
    } catch (error) {
      console.error('[UserService] Error al crear usuario:', error);
      throw error;
    }
  },

  // Actualizar usuario existente
  async update(id: number, userData: Partial<User>) {
    try {
      const response = await usuariosApi.actualizar(id, userData);
      console.log('[UserService] Update usuario response:', response);
      return response;
    } catch (error) {
      console.error('[UserService] Error al actualizar usuario:', error);
      throw error;
    }
  },

  // Eliminar usuario (cambiar estado a INACTIVO)
  async delete(id: number) {
    try {
      await usuariosApi.eliminar(id);
      console.log('[UserService] Delete usuario success for id:', id);
    } catch (error) {
      console.error('[UserService] Error al eliminar usuario:', error);
      throw error;
    }
  },

  // Cargar usuarios pendientes de verificación
  async listPending() {
    try {
      const response = await usuariosApi.listarSinVerificar();
      console.log('[UserService] Lista usuarios pendientes - RAW:', response);
      console.log('[UserService] Lista usuarios pendientes - DATA:', response.data);
      return response;
    } catch (error) {
      console.error('[UserService] Error al cargar usuarios pendientes:', error);
      throw error;
    }
  },

  // Aprobar usuario y asignar perfil
  async approve(user: UserWithId, profileId: number) {
    try {
      await usuariosApi.aprobar(Number(user.idUsuario), profileId);
      console.log('[UserService] Usuario aprobado:', user.idUsuario);
      
      // Disparar actualización de datos
      userService.refreshData();
    } catch (error) {
      console.error('[UserService] Error al aprobar usuario:', error);
      throw error;
    }
  },

  // Rechazar usuario
  async reject(user: UserWithId) {
    try {
      await usuariosApi.rechazar(Number(user.idUsuario));
      console.log('[UserService] Usuario rechazado:', user.idUsuario);
      
      // Disparar actualización de datos
      userService.refreshData();
    } catch (error) {
      console.error('[UserService] Error al rechazar usuario:', error);
      throw error;
    }
  },

  // Crear DTO para backend
  createDTO(user: UserWithId, overrides?: Partial<any>) {
    return createUserDTO(user, overrides);
  },

  // Disparar actualización de datos (para callbacks)
  refreshData(callback?: () => void) {
    console.log('[UserService] Disparando actualización de datos');
    if (callback) {
      try {
        callback();
      } catch (error) {
        console.warn('[UserService] Error en callback de actualización:', error);
      }
    }
    
    // Disparar evento personalizado para componentes que lo escuchen
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('user-data-updated'));
    }
  }
};

// Export por defecto del servicio
export default userService;