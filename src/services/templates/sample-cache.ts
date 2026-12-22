import { cacheRender, readCachedRender } from "@/services/wallpapers/render-cache";

const rendering = new Map<string, Promise<unknown>>();

export async function cachedSample(slug: string, params: URLSearchParams, render: () => Promise<Response>): Promise<Response> {
  const sorted = new URLSearchParams(params);
  sorted.sort();
  const key = `sample:${slug}:${sorted}`;
  const cached = readCachedRender(key);

  if (cached) {
    return cached;
  }

  const inFlight = rendering.get(key);

  if (inFlight) {
    await inFlight.catch(() => undefined);
    return readCachedRender(key) ?? render();
  }

  const work = render().then((response) => cacheRender(key, response));
  rendering.set(key, work);

  try {
    return await work;
  } finally {
    rendering.delete(key);
  }
}
