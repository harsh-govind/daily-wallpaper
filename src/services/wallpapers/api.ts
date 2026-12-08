import { SAVED_ERRORS } from "@/constants/wallpapers/saved";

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
