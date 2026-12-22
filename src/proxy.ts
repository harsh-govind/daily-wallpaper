import { NextResponse, type NextRequest } from "next/server";

import { AUTH_REDIRECTS, PROTECTED_API_ROUTES, PROTECTED_ROUTES } from "@/constants/app/routes";
import { SECURITY_ERRORS } from "@/constants/app/security";
import { hasSessionCookie, isMutatingMethod, isSameOrigin } from "@/lib/security/request";

function matchesRoute(pathname: string, routes: readonly string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const signedIn = hasSessionCookie(request.cookies);

  if (matchesRoute(pathname, PROTECTED_API_ROUTES)) {
    if (isMutatingMethod(request.method) && !isSameOrigin(request)) {
      return NextResponse.json({ error: SECURITY_ERRORS.crossOrigin }, { status: 403 });
    }

    return signedIn ? NextResponse.next() : NextResponse.json({ error: SECURITY_ERRORS.unauthorized }, { status: 401 });
  }

  if (matchesRoute(pathname, PROTECTED_ROUTES) && !signedIn) {
    return NextResponse.redirect(new URL(AUTH_REDIRECTS.unauthenticated, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/wallpapers/:path*", "/settings/:path*", "/api/wallpapers/:path*", "/api/profile/:path*", "/api/photos/:path*"],
};
