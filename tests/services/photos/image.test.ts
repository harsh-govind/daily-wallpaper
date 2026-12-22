import sharp from "sharp";
import { describe, expect, it } from "vitest";

import { composePhotoWallpaper } from "@/services/photos/compose";
import { preparePhoto } from "@/services/photos/image";

const picture = (width: number, height: number, background = "#3366cc") =>
  sharp({ create: { width, height, channels: 3, background } });

describe("preparePhoto", () => {
  it("removes location and camera details", async () => {
    const upload = await picture(900, 600)
      .withExif({ IFD0: { Make: "SecretCamera" }, IFD3: { GPSLatitude: "51/1 30/1 0/1" } })
      .jpeg()
      .toBuffer();
    expect(upload.includes("SecretCamera")).toBe(true);

    const { full, preview, width, height } = await preparePhoto(upload);

    for (const image of [full, preview]) {
      expect((await sharp(image).metadata()).exif).toBeUndefined();
      expect(image.includes("SecretCamera")).toBe(false);
    }
    expect([width, height]).toEqual([900, 600]);
  });

  it("refuses other formats, broken files, huge and tiny photos", async () => {
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"/>');

    await expect(preparePhoto(svg)).rejects.toMatchObject({ status: 415 });
    await expect(preparePhoto(await picture(900, 900).png().toBuffer())).rejects.toMatchObject({ status: 415 });
    await expect(preparePhoto(Buffer.from([0xff, 0xd8, 0xff, 1, 2, 3]))).rejects.toMatchObject({ status: 422 });
    await expect(preparePhoto(await picture(9000, 9000).jpeg().toBuffer())).rejects.toMatchObject({ status: 422 });
    await expect(preparePhoto(await picture(900, 100).jpeg().toBuffer())).rejects.toMatchObject({ status: 422 });
  });
});

describe("composePhotoWallpaper", () => {
  it("matches the screen exactly and keeps the drawing on top", async () => {
    const overlay = await sharp({ create: { width: 400, height: 300, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: await picture(100, 100, "#ff0000").png().toBuffer(), left: 0, top: 0 }])
      .png()
      .toBuffer();
    const result = await composePhotoWallpaper({
      photo: await picture(1000, 500).jpeg().toBuffer(),
      overlay,
      width: 400,
      height: 300,
      focusX: 50,
      focusY: 50,
      panel: { x: 150.4, y: 100.2, width: 260, height: 120.7 },
      panelRadius: 12,
      panelBlur: 28,
    });
    const { data, info } = await sharp(result).raw().toBuffer({ resolveWithObject: true });
    const pixel = (x: number, y: number) => [...data.subarray((y * info.width + x) * 3, (y * info.width + x) * 3 + 3)];

    expect([info.width, info.height, info.format]).toEqual([400, 300, "raw"]);
    expect(pixel(50, 50)[0]).toBeGreaterThan(230);
    expect(pixel(300, 50)[2]).toBeGreaterThan(180);
  });
});
