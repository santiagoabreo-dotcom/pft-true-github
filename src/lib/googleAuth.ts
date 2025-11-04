// API para integración con Google OAuth
export interface GoogleAuthRequest {
  email: string
  name: string
  googleId: string
  picture?: string
}

export interface GoogleAuthResponse {
  token: string
  user: {
    idUsuario: number
    email: string
    priNombre: string
    priApellido: string
    usuEstado: string
    idRol: number
    nroDocumento?: string
    googleId?: string
  }
  isNewUser: boolean
}

// Función para autenticar usuario de Google en el backend
export async function authenticateGoogleUser(userData: GoogleAuthRequest): Promise<GoogleAuthResponse> {
  // Usar backend real
  const apiUrl = 'http://localhost:8080/api/auth/google'
    
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || 'Error en autenticación con Google')
  }

  return response.json()
}