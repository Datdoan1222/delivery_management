import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function proxy(request: NextRequest) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken')?.value;

  //end refreshToken logic

  const { pathname } = request.nextUrl;

  const PUBLIC_ROUTES = ['/', '/login'];

  // Nếu là PUBLIC route
  if (PUBLIC_ROUTES.includes(pathname)) {
    if (accessToken) {
      return NextResponse.redirect(new URL('/orders', request.url));
    } else if (pathname === '/') {
      // Truy cập root chưa đăng nhập → chuyển về login
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Nếu là PRIVATE route nhưng chưa có token
  if (!PUBLIC_ROUTES.includes(pathname) && !accessToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
