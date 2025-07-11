import { NextRequest, NextResponse } from 'next/server'

// Rutas protegidas que requieren autenticación
const protectedRoutes = ['/dashboard']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Aplica solo a rutas protegidas
  if (protectedRoutes.includes(pathname)) {
    const authCookie = request.cookies.get('auth')?.value

    // Si no hay cookie, redirige al login
    if (!authCookie) {
      return NextResponse.redirect(new URL('/', request.url))
    }

    try {
      // Intenta parsear el contenido de la cookie
      const parsed = JSON.parse(authCookie)

      // Verifica que tenga información de usuario válida
      if (!parsed.user?.id) {
        return NextResponse.redirect(new URL('/', request.url))
      }
    } catch {
      // Si falla el parseo, redirige también
      return NextResponse.redirect(new URL('/', request.url))
    }
  }

  // Permite continuar con la solicitud si pasa las validaciones
  return NextResponse.next()
}

// Define qué rutas deben usar el middleware
export const config = {
  matcher: ['/dashboard'],
}
