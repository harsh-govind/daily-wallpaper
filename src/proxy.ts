import { NextResponse, type NextRequest } from "next/server";

import { API_ROUTES, AUTH_REDIRECTS, PROTECTED_ROUTES } from "@/constants/app/routes";
import { SECURITY_ERRORS } from "@/constants/app/security";
import { hasSessionCookie, isMutatingMethod, isSameOrigin } from "@/lib/security/request";

function isProtectedPage(pathname: string) {
  return PROTECTED_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const signedIn = hasSessionCookie(request.cookies);

  if (pathname.startsWith(API_ROUTES.wallpapers)) {
    if (isMutatingMethod(request.method) && !isSameOrigin(request)) {
      return NextResponse.json({ error: SECURITY_ERRORS.crossOrigin }, { status: 403 });
    }

    return signedIn ? NextResponse.next() : NextResponse.json({ error: SECURITY_ERRORS.unauthorized }, { status: 401 });
  }

  if (isProtectedPage(pathname) && !signedIn) {
    return NextResponse.redirect(new URL(AUTH_REDIRECTS.unauthenticated, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/templates/:path*", "/wallpapers/:path*", "/settings/:path*", "/api/wallpapers/:path*"],
};
