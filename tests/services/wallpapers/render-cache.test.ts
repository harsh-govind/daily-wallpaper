import { describe, expect, it } from "vitest";

import { RENDER_CACHE } from "@/constants/wallpapers/saved";
import { cacheRender, readCachedRender, renderCacheBytes } from "@/services/wallpapers/render-cache";

const image = (bytes: number) => new Response(new Uint8Array(bytes), { status: 200 });

describe("render cache", () => {
  it("never holds more than its byte limit and drops the oldest first", async () => {
    const size = Math.floor(RENDER_CACHE.maxBytes / 4);

    for (let index = 0; index < 10; index += 1) {
      await cacheRender(`wallpaper-${index}`, image(size));
      expect(renderCacheBytes()).toBeLessThanOrEqual(RENDER_CACHE.maxBytes);
    }

    expect(readCachedRender("wallpaper-0")).toBeNull();
    expect(readCachedRender("wallpaper-9")?.status).toBe(200);
  });

  it("replaces an entry without counting it twice", async () => {
    await cacheRender("same", image(1000));
    const before = renderCacheBytes();
    await cacheRender("same", image(1000));
    expect(renderCacheBytes()).toBe(before);
  });
});
