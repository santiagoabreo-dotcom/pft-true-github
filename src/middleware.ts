import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Rutas que requieren autenticación
  const protectedRoutes = [
    '/dashboard',
    '/usuarios',
    '/perfiles',
    '/actividades',
    '/espacios',
    '/reportes'
  ];
  
  // Verificar si la ruta actual requiere autenticación
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  if (isProtectedRoute) {
    // Buscar token en las cookies
    const token = request.cookies.get('auth-token')?.value;
    
    // Si no hay token, redirigir a login
    if (!token) {
      const loginUrl = new URL('/auth/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }
  
  // Si está en login y ya tiene token, ir al dashboard
  if (pathname === '/auth/login') {
    const token = request.cookies.get('auth-token')?.value;
    if (token) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }
  
  // La página raíz (/) es pública, no redirigir
  // Los usuarios autenticados pueden acceder desde el botón en la landing page
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};