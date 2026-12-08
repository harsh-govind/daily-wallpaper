import { MUTATING_METHODS, SESSION_COOKIE_NAMES } from "@/constants/app/security";

type CookieReader = { get: (name: string) => { value: string } | undefined };

export function hasSessionCookie(cookies: CookieReader) {
  return SESSION_COOKIE_NAMES.some((name) => Boolean(cookies.get(name)?.value));
}

export function isMutatingMethod(method: string) {
  return MUTATING_METHODS.some((allowed) => allowed === method);
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (!origin) {
    return request.headers.get("sec-fetch-site") !== "cross-site";
  }

  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}
