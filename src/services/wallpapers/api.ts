import { RATE_LIMITS } from "@/constants/app/rate-limits";
import { SAVED_ERRORS } from "@/constants/wallpapers/saved";
import { getSessionUserId } from "@/services/auth/session";
import { consumeRateLimit, rateLimitedResponse } from "@/services/security/rate-limit";

export function jsonError(error: string, status: number) {
  return Response.json({ error }, { status });
}

export function unauthorized() {
  return jsonError(SAVED_ERRORS.unauthorized, 401);
}

export function notFound() {
  return jsonError(SAVED_ERRORS.notFound, 404);
}

export async function readJson(request: Request): Promise<unknown> {
  return request.json().catch(() => null);
}

export async function requireMutationUser(): Promise<string | Response> {
  const userId = await getSessionUserId();

  if (!userId) {
    return unauthorized();
  }

  const limit = await consumeRateLimit("mutation", userId, RATE_LIMITS.mutation);
  return limit.allowed ? userId : rateLimitedResponse(limit);
}
