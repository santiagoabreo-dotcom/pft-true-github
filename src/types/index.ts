// Tipos para las APIs del backend ASUR

// Usuario
export interface User {
  id: number;
  nombre: string;
  email: string;
  idRol: number;
  fechaCreacion: string;
  activo: boolean;
}

// Perfil
export interface Perfil {
  id: number;
  nombre: string;
  descripcion: string;
}

// Funcionalidad
export interface Funcionalidad {
  id: number;
  nombre: string;
  descripcion: string;
  url: string;
}

// Actividad
export interface Actividad {
  id: number;
  nombre: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
  cupoMaximo: number;
  idTipoActividad: number;
  activo: boolean;
}

// Tipo de Actividad
export interface TipoActividad {
  id: number;
  nombre: string;
  descripcion: string;
}

// Espacio
export interface Espacio {
  id: number;
  nombre: string;
  descripcion: string;
  capacidad: number;
  ubicacion: string;
}

// Inscripción
export interface Inscripcion {
  idUsuario: number;
  idActividad: number;
  fechaInscripcion: string;
  estado: string;
}

// Reserva
export interface Reserva {
  id: number;
  idEspacio: number;
  idUsuario: number;
  fechaReserva: string;
  fechaInicio: string;
  fechaFin: string;
  estado: string;
}

// Pago
export interface Pago {
  id: number;
  idUsuario: number;
  idActividad: number;
  monto: number;
  fechaPago: string;
  metodoPago: string;
}

// Auditoría
export interface RegistroAuditoria {
  id: number;
  usuario: string;
  accion: string;
  tabla: string;
  fecha: string;
  detalles: string;
}

// Acceso a Funcionalidad
export interface AccesoFuncionalidad {
  idPerfil: number;
  idFuncionalidad: number;
  fechaAsignacion: string;
}

// Auxiliar Administrativo
export interface AuxiliarAdministrativo {
  id: number;
  idUsuario: number;
  fechaAsignacion: string;
  activo: boolean;
}

// Respuesta estándar de la API
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}