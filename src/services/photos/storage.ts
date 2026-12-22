import { AwsClient } from "aws4fetch";

import { PHOTO_STORAGE } from "@/constants/photos/photo";
import { PhotoError } from "@/lib/photos/errors";
import type { PhotoStorageConfig, PhotoVariant } from "@/types/photos/photo";

const VARIANTS: PhotoVariant[] = ["full", "preview"];

function storageConfig(): PhotoStorageConfig {
  const { R2_ENDPOINT, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;

  if (!R2_ENDPOINT || !R2_BUCKET || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
    throw new PhotoError("unavailable", 503);
  }

  return {
    endpoint: R2_ENDPOINT.replace(/\/+$/, ""),
    bucket: R2_BUCKET,
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
  };
}

async function send(method: "GET" | "PUT" | "DELETE", photoId: string, variant: PhotoVariant, body?: Buffer) {
  const { endpoint, bucket, accessKeyId, secretAccessKey } = storageConfig();
  const client = new AwsClient({
    accessKeyId,
    secretAccessKey,
    region: PHOTO_STORAGE.region,
    service: PHOTO_STORAGE.service,
    retries: PHOTO_STORAGE.retries,
  });

  const response = await client
    .fetch(`${endpoint}/${bucket}/${PHOTO_STORAGE.prefix}/${photoId}/${variant}`, {
      method,
      body: body ? new Uint8Array(body) : undefined,
      headers: body ? { "Content-Type": "application/octet-stream" } : undefined,
      signal: AbortSignal.timeout(PHOTO_STORAGE.timeoutMs),
    })
    .catch(() => null);

  if (!response?.ok) {
    console.error(`Photo storage ${method} failed with ${response?.status ?? "no response"}.`);
    throw new PhotoError("unavailable", 503);
  }

  return response;
}

export async function putPhotoObject(photoId: string, variant: PhotoVariant, body: Buffer) {
  await send("PUT", photoId, variant, body);
}

export async function getPhotoObject(photoId: string, variant: PhotoVariant) {
  return Buffer.from(await (await send("GET", photoId, variant)).arrayBuffer());
}

export async function deletePhotoObjects(photoId: string) {
  await Promise.all(VARIANTS.map((variant) => send("DELETE", photoId, variant)));
}
