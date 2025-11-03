// Utilidades para usuarios - DEPRECATED: Usar userService.ts para nuevas funcionalidades
import type { UserWithId } from '@/types';
import userService from '../services/userService';

// Re-export tipos centralizados
export type { UserWithId } from '@/types';

// Re-export función de creación de DTO del servicio
export const createUserDTO = userService.createDTO;

// Re-export constantes del servicio
export { USER_STATES, USER_ROLES, ROLE_NAMES } from '../services/userService';

// Re-export helpers del servicio  
export { isUserPending, isUserApproved, isUserRejected } from '../services/userService';

// Función de actualización de datos - wrapper del servicio
export function refreshUserData(onUserUpdated?: () => void) {
  return userService.refreshData(onUserUpdated);
}