import { NextRequest, NextResponse } from 'next/server';

// Define las rutas protegidas
const protectedRoutes = ['/dashboard'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Verificar si la ruta es protegida
  if (protectedRoutes.includes(pathname)) {
    const auth = request.cookies.get('auth')?.value;

    // Si no hay cookie de auth, redirige al login
    if (auth !== 'true') {
      return NextResponse.redirect(new URL('/', request.url)); // Login
    }
  }

  return NextResponse.next();
}

// Define qué rutas usa el middleware
export const config = {
  matcher: ['/dashboard'],
};
