import { randomBytes } from "node:crypto";

import { describe, expect, it } from "vitest";

import { PHOTO_LIMITS } from "@/constants/photos/photo";
import { createPhotoKey, decrypt, encrypt, parseMasterKey } from "@/lib/photos/crypto";
import { readLimitedBody } from "@/lib/photos/read-body";
import { uploadSize } from "@/lib/photos/prepare";
import { groupFields, splitStudioGroups } from "@/lib/templates/studio";
import { STYLE_FIELDS } from "@/constants/templates/shared/common-fields";
import { isFieldVisible, parseOptionValues } from "@/lib/templates/options";
import { createWorkQueue } from "@/lib/utils/work-queue";
import { photoCrop } from "@/lib/wallpaper/photo-crop";

describe("photo encryption", () => {
  const key = createPhotoKey();
  const data = Buffer.from("a private photo");

  it("round trips and never repeats itself", () => {
    const sealed = encrypt(data, key, "photo:1:full");

    expect(decrypt(sealed, key, "photo:1:full")).toEqual(data);
    expect(sealed.includes(data)).toBe(false);
    expect(encrypt(data, key, "photo:1:full")).not.toEqual(sealed);
  });

  it("refuses the wrong key, the wrong photo and changed data", () => {
    const sealed = encrypt(data, key, "photo:1:full");
    const changed = Buffer.from(sealed);
    changed[changed.length - 1] ^= 1;

    expect(() => decrypt(sealed, createPhotoKey(), "photo:1:full")).toThrow();
    expect(() => decrypt(sealed, key, "photo:2:full")).toThrow();
    expect(() => decrypt(changed, key, "photo:1:full")).toThrow();
    expect(() => decrypt(sealed.subarray(0, 10), key, "photo:1:full")).toThrow();
  });

  it("only accepts a full-length master key", () => {
    expect(parseMasterKey(randomBytes(32).toString("base64"))).toHaveLength(32);
    expect(parseMasterKey(randomBytes(16).toString("base64"))).toBeNull();
    expect(parseMasterKey(undefined)).toBeNull();
  });
});

describe("photo uploads", () => {
  it("stops reading once a body passes the limit, whatever its headers say", async () => {
    let sent = 0;
    const body = new ReadableStream<Uint8Array>({
      pull(controller) {
        sent += 1;
        controller.enqueue(new Uint8Array(1000));
      },
    });
    const request = new Request("http://localhost", { method: "POST", body, duplex: "half" } as RequestInit);

    await expect(readLimitedBody(request, 5000)).rejects.toMatchObject({ status: 413 });
    expect(sent).toBeLessThan(10);
  });

  it("keeps uploads inside what phone browsers and the server accept", () => {
    for (const [width, height] of [[8064, 6048], [6048, 8064], [12000, 2000], [800, 600]]) {
      const size = uploadSize(width, height);
      expect(size.width * size.height).toBeLessThanOrEqual(PHOTO_LIMITS.clientPixels);
      expect(Math.max(size.width, size.height)).toBeLessThanOrEqual(PHOTO_LIMITS.maxSide);
    }

    expect(uploadSize(800, 600)).toEqual({ width: 800, height: 600 });
  });
});

describe("photo work queue", () => {
  it("runs one job at a time and turns extra ones away", async () => {
    const run = createWorkQueue(1, 1, () => new Error("busy"));
    let running = 0;
    let most = 0;
    const job = async () => {
      running += 1;
      most = Math.max(most, running);
      await new Promise((resolve) => setTimeout(resolve, 5));
      running -= 1;
    };
    const results = await Promise.allSettled([run(job), run(job), run(job)]);

    expect(most).toBe(1);
    expect(results.map((result) => result.status)).toEqual(["fulfilled", "fulfilled", "rejected"]);
    await expect(run(async () => "again")).resolves.toBe("again");
  });
});

describe("photo crop", () => {
  it("fills a phone and a computer screen from the same photo", () => {
    const photo = { width: 4000, height: 3000 };
    const phone = photoCrop(photo, { width: 1206, height: 2622 }, 50, 50);
    const computer = photoCrop(photo, { width: 2560, height: 1664 }, 50, 0);

    expect(phone.height).toBe(3000);
    expect(phone.width / phone.height).toBeCloseTo(1206 / 2622, 2);
    expect(computer).toMatchObject({ x: 0, y: 0, width: 4000 });
    expect(computer.width / computer.height).toBeCloseTo(2560 / 1664, 2);
  });

  it("stays inside the photo at every position", () => {
    for (const focus of [-20, 0, 33, 100, 400]) {
      const crop = photoCrop({ width: 1001, height: 777 }, { width: 3440, height: 1440 }, focus, focus);
      expect(crop.x).toBeGreaterThanOrEqual(0);
      expect(crop.y).toBeGreaterThanOrEqual(0);
      expect(crop.x + crop.width).toBeLessThanOrEqual(1001);
      expect(crop.y + crop.height).toBeLessThanOrEqual(777);
    }
  });
});

describe("photo options", () => {
  it("drops anything that is not a photo id", () => {
    const parse = (photo: string) => parseOptionValues(STYLE_FIELDS, new URLSearchParams({ photo }), "2026-12-22").photo;

    expect(parse("352B6305-37cf-4eb5-bcbc-d34c93662267")).toBe("352b6305-37cf-4eb5-bcbc-d34c93662267");
    expect(parse("../../secrets")).toBe("");
    expect(parse("https://example.com/a.jpg")).toBe("");
  });

  it("gathers the photo controls and the panel in one group", () => {
    const groupsFor = (backdrop: string) =>
      splitStudioGroups(groupFields(STYLE_FIELDS.filter((field) => isFieldVisible(field, { backdrop }))));

    expect(groupsFor("photo").photo[0].fields.map((field) => field.key)).toEqual(["photo", "photoX", "photoY", "photoFade", "panel"]);
    expect(groupsFor("photo").fineTune.flatMap((group) => group.fields).some((field) => field.key === "panel")).toBe(false);
    expect(groupsFor("glow").photo).toEqual([]);
  });
});
