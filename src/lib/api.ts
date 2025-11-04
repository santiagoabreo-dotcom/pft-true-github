// Configuración de API para el backend ASUR
import axios from 'axios';
import type { ApiResponse } from '@/types';

// URL base de la API Spring Boot
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

// Cliente de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar JWT token automáticamente
api.interceptors.request.use(
  (config) => {
    console.log('=== REQUEST INTERCEPTOR ===');
    console.log('Request interceptor - URL:', config.url);
    console.log('Request method:', config.method?.toUpperCase());
    
    // Rutas que NO requieren autenticación
    const publicEndpoints = [
      '/auth/login',
      '/auth/google',
      '/auth/register' // Nuevo endpoint público de registro
    ];
    
    const isPublicEndpoint = publicEndpoints.some(endpoint => 
      config.url?.includes(endpoint)
    );
    
    if (isPublicEndpoint && config.method?.toLowerCase() === 'post') {
      console.log('Endpoint público detectado, no agregando token');
      console.log('=== FIN REQUEST INTERCEPTOR ===');
      return config;
    }
    
    // Obtener token del localStorage (Zustand persist lo guarda ahí)
    if (typeof window !== 'undefined') {
      const authStore = localStorage.getItem('auth-storage');
      console.log('Auth storage encontrado:', !!authStore);
      if (authStore) {
        try {
          const parsed = JSON.parse(authStore);
          const token = parsed?.state?.user?.token;
          
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
            console.log('Token agregado al header');
            console.log('Authorization header:', config.headers.Authorization?.substring(0, 50) + '...');
            
            // Decodificar token para debugging
            try {
              const payload = JSON.parse(atob(token.split('.')[1]));
              console.log('Token payload - Role:', payload.role);
              console.log('Token payload - Sub:', payload.sub);
              console.log('Token expira en:', new Date(payload.exp * 1000));
            } catch (e) {
              console.error('Error decodificando token en interceptor:', e);
            }
          } else {
            console.log('No se encontró token en auth storage');
          }
        } catch (error) {
          console.warn('Error parsing auth storage:', error);
        }
      } else {
        console.log('No hay auth storage disponible');
      }
    }
    console.log('=== FIN REQUEST INTERCEPTOR ===');
    return config;
  },
  (error) => {
    console.error('Error en request interceptor:', error);
    return Promise.reject(error);
  }
);

// Interceptor para manejar respuestas de error (401, etc.)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido, limpiar store y redirigir
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth-storage');
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

// ===== USUARIOS =====
export const usuariosApi = {
  listar: () => api.get('/usuarios'),
  obtener: (id: number) => api.get(`/usuarios/${id}`),
  crear: (usuario: any) => api.post('/usuarios', usuario),
  actualizar: (id: number, usuario: any) => api.put(`/usuarios/${id}`, usuario),
  eliminar: (id: number) => api.delete(`/usuarios/${id}`),
  actualizarMisDatos: (usuario: any) => api.put('/usuarios/me', usuario),
  listarSinVerificar: () => api.get('/usuarios/sin-verificar'),
  aprobar: (id: number, roleId: number) => api.post(`/usuarios/${id}/approve?roleId=${roleId}`),
  rechazar: (id: number) => api.post(`/usuarios/${id}/reject`),
};

// ===== PERFILES =====
export const perfilesApi = {
  listar: () => api.get('/perfiles'),
  obtener: (id: number) => api.get(`/perfiles/${id}`),
  crear: (perfil: any) => api.post('/perfiles', perfil),
  actualizar: (id: number, perfil: any) => api.put(`/perfiles/${id}`, perfil),
  eliminar: (id: number) => api.delete(`/perfiles/${id}`),
};

// ===== FUNCIONALIDADES =====
export const funcionalidadesApi = {
  listar: () => api.get('/funcionalidades'),
  obtener: (id: number) => api.get(`/funcionalidades/${id}`),
  crear: (funcionalidad: any) => api.post('/funcionalidades', funcionalidad),
  actualizar: (id: number, funcionalidad: any) => api.put(`/funcionalidades/${id}`, funcionalidad),
  eliminar: (id: number) => api.delete(`/funcionalidades/${id}`),
};

// ===== ACTIVIDADES =====
export const actividadesApi = {
  listar: () => api.get('/actividades'),
  obtener: (id: number) => api.get(`/actividades/${id}`),
  crear: (actividad: any) => api.post('/actividades', actividad),
  actualizar: (id: number, actividad: any) => api.put(`/actividades/${id}`, actividad),
  eliminar: (id: number) => api.delete(`/actividades/${id}`),
  cancelar: (id: number) => api.put(`/actividades/cancelar/${id}`),
  obtenerPorInscripcion: () => api.get('/actividades/obtenerPorInscripcion'),
};

// ===== ESPACIOS =====
export const espaciosApi = {
  listar: () => api.get('/espacios'),
  obtener: (id: number) => api.get(`/espacios/${id}`),
  crear: (espacio: any) => api.post('/espacios', espacio),
  actualizar: (id: number, espacio: any) => api.put(`/espacios/${id}`, espacio),
  eliminar: (id: number) => api.delete(`/espacios/${id}`),
};

// ===== TIPOS DE ACTIVIDAD =====
export const tipoActividadesApi = {
  listar: () => api.get('/tipo-actividad'),
  obtener: (id: number) => api.get(`/tipo-actividad/${id}`),
  crear: (tipoActividad: any) => api.post('/tipo-actividad', tipoActividad),
  actualizar: (id: number, tipoActividad: any) => api.put(`/tipo-actividad/${id}`, tipoActividad),
  eliminar: (id: number) => api.delete(`/tipo-actividad/${id}`),
};

// ===== INSCRIPCIONES =====
export const inscripcionesApi = {
  listar: () => api.get('/inscripciones'),
  obtener: (idUsuario: number, idActividad: number) => api.get(`/inscripciones/${idUsuario}/${idActividad}`),
  crear: (inscripcion: any) => api.post('/inscripciones', inscripcion),
  cancelar: (inscripcion: any) => api.put('/inscripciones/cancelar', inscripcion),
  eliminar: (idUsuario: number, idActividad: number) => api.delete(`/inscripciones/${idUsuario}/${idActividad}`),
  reportePorTipo: (datos: any) => api.post('/inscripciones/reporte/tipo-actividad', datos),
  reportePorActividad: (datos: any) => api.post('/inscripciones/reporte/actividades', datos),
};

// ===== RESERVAS =====
export const reservasApi = {
  crear: (reserva: any) => api.post('/reservas', reserva),
  cancelar: (id: number) => api.put(`/reservas/cancelar/${id}`),
  reportePorFecha: () => api.get('/reservas/reporte/por-fecha'),
  reportePorEspacio: (idEspacio: number) => api.get(`/reservas/reporte/por-espacio/${idEspacio}`),
};

// ===== PAGOS =====
export const pagosApi = {
  listar: () => api.get('/pagos'),
  obtener: (id: number) => api.get(`/pagos/${id}`),
  crear: (pago: any) => api.post('/pagos', pago),
  actualizar: (id: number, pago: any) => api.put(`/pagos/${id}`, pago),
  eliminar: (id: number) => api.delete(`/pagos/${id}`),
  listarPorUsuario: (idUsuario: number) => api.get(`/pagos/usuario/${idUsuario}/fecha`),
  listarPorFecha: () => api.get('/pagos/fecha'),
  listarPorActividad: (idActividad: number) => api.get(`/pagos/actividad/${idActividad}`),
};

// ===== AUXILIARES ADMINISTRATIVOS =====
export const auxiliaresApi = {
  listar: () => api.get('/auxiliares'),
  obtener: (id: number) => api.get(`/auxiliares/${id}`),
  crear: (auxiliar: any) => api.post('/auxiliares', auxiliar),
  eliminar: (id: number) => api.delete(`/auxiliares/${id}`),
  buscarPorUsuario: (idUsuario: number) => api.get(`/auxiliares/usuario/${idUsuario}`),
};

// ===== ACCESOS FUNCIONALIDADES =====
export const accesosFuncionalidadesApi = {
  listar: () => api.get('/accesos-funcionalidades'),
  crear: (acceso: any) => api.post('/accesos-funcionalidades', acceso),
  listarPorPerfil: (idPerfil: number) => api.get(`/accesos-funcionalidades/perfil/${idPerfil}`),
  eliminar: (idPerfil: number, idFuncionalidad: number) => api.delete(`/accesos-funcionalidades/${idPerfil}/${idFuncionalidad}`),
};

// ===== AUDITORÍA =====
export const auditoriaApi = {
  listar: () => api.get('/auditoria'),
};

// ===== AUTENTICACIÓN =====
export const authApi = {
  login: (credentials: { email: string; password: string }) => 
    api.post('/auth/login', { 
      username: credentials.email,  // Backend espera 'username' 
      password: credentials.password 
    }),
  refresh: () => api.post('/auth/refresh'),
  logout: () => api.post('/auth/logout'),
  register: (userData: any) => api.post('/auth/register', userData), // Registro público
};

export default api;