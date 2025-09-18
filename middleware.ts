import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value || null;

  const protectedRoutes = ["/", "/products", "/cart", "/wishlist", "/categories", "/brands"];
  const authRoutes = ["/login", "/logout"];

  const { pathname } = req.nextUrl;

  // If user not logged in and trying to access protected page → redirect to login
  if (!token && protectedRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // If user is logged in and tries to go to login → redirect to home
  if (token && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/products/:path*", "/cart/:path*", "/wishlist/:path*", "/categories/:path*", "/brands/:path*", "/login", "/logout"],
};
