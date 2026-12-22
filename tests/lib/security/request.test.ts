import { describe, expect, it } from "vitest";

import { clientIpFromHeaders } from "@/lib/security/client-ip";
import { isSameOrigin } from "@/lib/security/request";

function post(headers: Record<string, string>, url = "http://localhost:12345/api/wallpapers") {
  return new Request(url, { method: "POST", headers });
}

describe("isSameOrigin", () => {
  it("accepts the public host behind a proxy that rewrites the request URL", () => {
    expect(isSameOrigin(post({ origin: "https://dailywallpaper.xyz", host: "dailywallpaper.xyz" }))).toBe(true);
  });

  it("accepts a forwarded host", () => {
    expect(
      isSameOrigin(post({ origin: "https://dailywallpaper.xyz", "x-forwarded-host": "dailywallpaper.xyz" })),
    ).toBe(true);
  });

  it("rejects another site", () => {
    expect(isSameOrigin(post({ origin: "https://evil.example", host: "dailywallpaper.xyz" }))).toBe(false);
  });

  it("falls back to fetch metadata when there is no origin", () => {
    expect(isSameOrigin(post({ "sec-fetch-site": "same-origin" }))).toBe(true);
    expect(isSameOrigin(post({ "sec-fetch-site": "cross-site" }))).toBe(false);
  });
});

describe("clientIpFromHeaders", () => {
  it("uses the address the router added, not one the visitor sent", () => {
    expect(clientIpFromHeaders(new Headers({ "x-forwarded-for": "1.2.3.4, 203.0.113.9" }))).toBe("203.0.113.9");
  });
});
