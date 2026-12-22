import { UNKNOWN_CLIENT } from "@/constants/app/rate-limits";

export function clientIpFromHeaders(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return forwarded || headers.get("x-real-ip") || UNKNOWN_CLIENT;
}

export function clientIp(request: Request) {
  return clientIpFromHeaders(request.headers);
}
