'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

function ErrorContent() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error de Autenticación</h1>
        
        <div className="mb-4">
          <p className="text-gray-600 mb-2">Ha ocurrido un error durante la autenticación:</p>
          <div className="bg-red-50 border border-red-200 rounded p-3">
            <code className="text-red-800 text-sm">
              {error || 'Error desconocido'}
            </code>
          </div>
        </div>

        <div className="space-y-2">
          <Link 
            href="/auth/login"
            className="block w-full text-center py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Volver al Login
          </Link>
          
          <Link 
            href="/"
            className="block w-full text-center py-2 px-4 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
          >
            Ir al Inicio
          </Link>
        </div>

        <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-yellow-800 text-sm">
            <strong>Tip:</strong> Verifica que las credenciales de Google estén configuradas correctamente
            y que las URLs de redirección sean exactas.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AuthError() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    }>
      <ErrorContent />
    </Suspense>
  )
}