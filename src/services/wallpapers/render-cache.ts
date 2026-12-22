import { RENDER_CACHE } from "@/constants/wallpapers/saved";
import type { CachedRender } from "@/types/wallpapers/saved";

const cache = new Map<string, CachedRender>();
let cachedBytes = 0;

function drop(key: string) {
  const entry = cache.get(key);

  if (entry) {
    cachedBytes -= entry.body.byteLength;
    cache.delete(key);
  }
}

function makeRoom(bytes: number) {
  const now = Date.now();

  for (const [key, entry] of cache) {
    if (entry.expiresAt <= now) {
      drop(key);
    }
  }

  for (const key of cache.keys()) {
    if (cachedBytes + bytes <= RENDER_CACHE.maxBytes) {
      return;
    }

    drop(key);
  }
}

export function readCachedRender(key: string) {
  const entry = cache.get(key);

  if (!entry || entry.expiresAt <= Date.now()) {
    drop(key);
    return null;
  }

  return new Response(entry.body.slice(0), { status: entry.status, headers: entry.headers });
}

export async function cacheRender(key: string, response: Response) {
  const body = await response.arrayBuffer();
  const headers = [...response.headers.entries()];

  if (response.ok && body.byteLength <= RENDER_CACHE.maxBytes) {
    drop(key);
    makeRoom(body.byteLength);
    cache.set(key, { body, status: response.status, headers, expiresAt: Date.now() + RENDER_CACHE.ttlMs });
    cachedBytes += body.byteLength;
  }

  return new Response(body.slice(0), { status: response.status, headers });
}

export function renderCacheBytes() {
  return cachedBytes;
}
