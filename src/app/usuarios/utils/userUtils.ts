import type { User } from '@/types';

// Tipo extendido para compatibilidad con ABM (usado en todos los modales)
export type UserWithId = User & { id: string | number };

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
  PENDING: 5, // SIN_VERIFICAR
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
  [USER_ROLES.AUX_ADMIN]: 'Auxiliar Administrativo',
  [USER_ROLES.SOCIO]: 'Socio',
  [USER_ROLES.NO_SOCIO]: 'No Socio',
  [USER_ROLES.SIN_VERIFICAR]: 'Sin Verificar'
} as const;

// Utilidades de estado
export function isUserPending(user: UserWithId | null): boolean {
  return user?.id_rol === USER_STATES.PENDING;
}

export function isUserApproved(user: UserWithId | null): boolean {
  return Boolean(user && user.id_rol !== USER_STATES.PENDING && user.usuEstado === USER_STATES.ACTIVE);
}

export function isUserRejected(user: UserWithId | null): boolean {
  return user?.usuEstado === USER_STATES.INACTIVE;
}

// Utilidad para refrescar datos
export function refreshUserData(onUserUpdated?: () => void) {
  if (onUserUpdated) {
    onUserUpdated();
  } else {
    window.location.reload();
  }
}