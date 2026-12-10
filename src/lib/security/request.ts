import { MUTATING_METHODS, SESSION_COOKIE_NAMES } from "@/constants/app/security";
import { siteUrl } from "@/lib/app/site-url";

type CookieReader = { get: (name: string) => { value: string } | undefined };

export function hasSessionCookie(cookies: CookieReader) {
  return SESSION_COOKIE_NAMES.some((name) => Boolean(cookies.get(name)?.value));
}

export function isMutatingMethod(method: string) {
  return MUTATING_METHODS.some((allowed) => allowed === method);
}

function requestHosts(request: Request) {
  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  return [forwarded, request.headers.get("host"), new URL(request.url).host, siteUrl().host].filter(
    (host): host is string => Boolean(host),
  );
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (!origin) {
    return request.headers.get("sec-fetch-site") !== "cross-site";
  }

  try {
    return requestHosts(request).includes(new URL(origin).host);
  } catch {
    return false;
  }
}
