import { PhotoError } from "@/lib/photos/errors";

export async function readLimitedBody(request: Request, maxBytes: number) {
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes) {
    throw new PhotoError("tooLarge", 413);
  }

  const reader = request.body?.getReader();

  if (!reader) {
    throw new PhotoError("invalid", 400);
  }

  const chunks: Uint8Array[] = [];
  let size = 0;

  for (let part = await reader.read(); !part.done; part = await reader.read()) {
    size += part.value.byteLength;

    if (size > maxBytes) {
      await reader.cancel().catch(() => undefined);
      throw new PhotoError("tooLarge", 413);
    }

    chunks.push(part.value);
  }

  return Buffer.concat(chunks, size);
}
