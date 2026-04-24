import { NextResponse } from "next/server"

export function middleware(request) {
  const token = request.cookies.get("token")?.value
  const isLoginPage = request.nextUrl.pathname === "/login"
  const isDashboard = request.nextUrl.pathname.startsWith("/dashboard")

  // Chưa có token mà vào dashboard → redirect login
  if (isDashboard && !token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Đã có token mà vào login → redirect dashboard
  if (isLoginPage && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
}