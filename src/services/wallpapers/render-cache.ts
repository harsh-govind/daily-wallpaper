import { RENDER_CACHE } from "@/constants/wallpapers/saved";
import type { CachedRender } from "@/types/wallpapers/saved";

const cache = new Map<string, CachedRender>();

export function readCachedRender(key: string) {
  const entry = cache.get(key);

  if (!entry || entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return null;
  }

  return new Response(entry.body.slice(0), { status: entry.status, headers: entry.headers });
}

export async function cacheRender(key: string, response: Response) {
  const body = await response.arrayBuffer();
  const headers = [...response.headers.entries()];

  if (response.ok) {
    if (cache.size >= RENDER_CACHE.maxEntries) {
      const oldest = cache.keys().next().value;

      if (oldest !== undefined) {
        cache.delete(oldest);
      }
    }

    cache.set(key, { body, status: response.status, headers, expiresAt: Date.now() + RENDER_CACHE.ttlMs });
  }

  return new Response(body.slice(0), { status: response.status, headers });
}
