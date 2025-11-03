// Tipos para la API de ASUR basados en la estructura real de PostgreSQL

// ===== GEOGRAFÍA =====
export interface Pais {
  id_pais: number;
  nom_pais: string;
}

export interface Departamento {
  id_departamento: number;
  nom_departamento: string;
  id_pais: number;
}

export interface Ciudad {
  id_ciudad: number;
  nom_ciudad: string;
  id_departamento: number;
}

// ===== ROLES Y PERFILES =====
export interface Rol {
  id_rol: number;
  nombre: string;
  descripcion?: string;
}

export interface Perfil {
  id_perfil: number;
  nom_perfil: string;
  des_perfil?: string;
  per_estado: 'ACTIVO' | 'INACTIVO';
  fecha_creacion?: string;
  usuario_creador?: string;
  fecha_actualizacion?: string;
  usuario_actualizador?: string;
}

// ===== USUARIOS =====
export interface User {
  idUsuario: number;
  nroDocumento: string;
  priNombre: string;
  segNombre?: string;
  priApellido: string;
  segApellido?: string;
  tipoDoc: 'CI' | 'DNI' | 'PASAPORTE' | 'OTRO';
  fecNacimiento: string;
  mail: string;
  contrasenaHash?: string; // No se debe mostrar en frontend
  usuEstado: 'SIN VALIDAR' | 'ACTIVO' | 'INACTIVO';
  nroSocio?: number; // Campo desde la BD (viene como nroSocio desde el DTO)
  calle: string;
  nroPuerta: string;
  nroApartamento?: string;
  bis: boolean;
  codPostal?: string;
  idPerfil: number;
  idCiudad: number;
  id_rol: number; // Este campo viene en snake_case de la API
  fecha_creacion?: string; // Estos también vienen en snake_case
  fecha_actualizacion?: string;
  usuario_creador?: string;
  usuario_actualizador?: string;
}

// Tipo extendido para compatibilidad con ABM
export type UserWithId = User & { id: string | number };

export interface Telefono {
  idUsuario: number;
  nroTelefono: string;
}

// ===== FUNCIONALIDADES =====
export interface Funcionalidad {
  id_funcionalidad: number;
  nom_funcionalidad: string;
  des_funcionalidad?: string;
  fun_estado: 'ACTIVO' | 'INACTIVO';
}

export interface AccesoFuncionalidad {
  id_funcionalidad: number;
  id_perfil: number;
}

// ===== AUXILIARES Y SOCIOS =====
export interface AuxAdministrativo {
  id_aux_administrativo: number;
  id_usuario: number;
}

export interface Subcomision {
  id_subcomision: number;
  nom_subcomision: string;
  des_subcomision?: string;
}

export interface Socio {
  id_socio: number;
  cat_socio: string;
  dif_auditiva: boolean;
  len_sena: boolean;
  id_usuario?: number;
  id_subcomision?: number;
}

// ===== ESPACIOS =====
export interface Espacio {
  id_espacio: number;
  nom_espacio: string;
  capacidad: number;
  precio_socio?: number;
  precio_no_socio?: number;
  vig_precio?: string;
  esp_observacion?: string;
  esp_estado: 'ACTIVO' | 'INACTIVO';
}

// ===== ACTIVIDADES =====
export interface TipoActividad {
  id_tipo_actividad: number;
  tipo_act_nombre: string;
  tipo_act_descripcion?: string;
  fec_baja?: string;
  raz_baja?: string;
  comentario?: string;
  tipo_act_estado: 'ACTIVO' | 'INACTIVO';
}

export interface Actividad {
  id_actividad: number;
  actividad_nom: string;
  acrividad_descripcion?: string;
  objetivo?: string;
  fec_actividad: string;
  hora_activdad: string;
  duracion?: string;
  inscripcion: boolean;
  costo?: number;
  fec_inscripcion?: string;
  fec_apertura_inscripcion: string;
  fec_cierre_inscripcion: string;
  tipo_pago: 'EFECTIVO' | 'TRANSFERENCIA' | 'DEBITO' | 'CREDITO';
  act_observaciones?: string;
  act_estado: 'ACTIVO' | 'INACTIVO';
  id_tipo_actividad?: number;
  id_aux_administrativo?: number;
  id_espacio?: number;
}

// ===== INSCRIPCIONES =====
export interface InscripcionActividad {
  id_usuario: number;
  id_actividad: number;
  fec_inscripcion: string;
  ins_cancelada: boolean;
}

// ===== RESERVAS =====
export interface ReservaEspacio {
  id_reserva: number;
  fec_reserva_actividad?: string;
  hora_reserva_actividad?: string;
  duracion?: string;
  cantidad_personas?: number;
  fec_vto_sena?: string; // Campo calculado
  cst_actividad?: number;
  fec_pago_senia?: string;
  imp_pagado?: number;
  imp_a_pagar?: number;
  sdo_pendiente?: number; // Campo calculado
  fec_conf_reserva?: string;
  hora_conf_reserva?: string;
  res_cancelada: boolean;
  id_usuario: number;
  id_espacio: number;
}

// ===== PAGOS =====
export interface Pago {
  id_pago: number;
  fecha_cobro: string;
  monto: number;
  forma_cobro: 'EFECTIVO' | 'TRANSFERENCIA' | 'DEBITO' | 'CREDITO';
  id_actividad?: number;
  id_reserva?: number;
  id_usuario: number;
}

// ===== AUDITORÍA =====
export interface AudUsuario {
  id_aud_usuario: number;
  fecha_hora: string;
  operacion: string;
  terminal: string;
  id_usuario: number;
}

export interface RegistroActividad {
  id_registro: number;
  usuario?: string;
  metodo: string;
  endpoint: string;
  fecha_hora: string;
  cuerpo_solicitud?: string;
  cuerpo_respuesta?: string;
}

// ===== RESPUESTAS API =====
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status?: number;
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