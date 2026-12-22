import { describe, expect, it } from "vitest";

import { cachedSample } from "@/services/templates/sample-cache";

describe("sample cache", () => {
  it("draws a sample once for everyone asking at the same time", async () => {
    let drawn = 0;
    const render = async () => {
      drawn += 1;
      await new Promise((resolve) => setTimeout(resolve, 5));
      return new Response("image");
    };
    const ask = (query: string) => cachedSample("moon", new URLSearchParams(query), render);
    const responses = await Promise.all([ask("sample=1&size=thumb"), ask("size=thumb&sample=1"), ask("sample=1&size=thumb")]);

    expect(await Promise.all(responses.map((response) => response.text()))).toEqual(["image", "image", "image"]);
    expect(drawn).toBe(1);
  });

  it("does not remember a failure", async () => {
    const params = new URLSearchParams("sample=1&fail=1");
    expect((await cachedSample("moon", params, async () => new Response("no", { status: 500 }))).status).toBe(500);
    expect((await cachedSample("moon", params, async () => new Response("yes"))).status).toBe(200);
  });
});
