import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const isAuthPage = ['/login', '/register'].includes(request.nextUrl.pathname)
  const hasSession = request.cookies.has('supabase-auth-token')
  
  // Just UX redirects, NOT security
  if (!isAuthPage && !hasSession) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  if (isAuthPage && hasSession) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)']
}