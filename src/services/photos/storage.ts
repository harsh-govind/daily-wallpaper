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

async function send(method: "GET" | "PUT" | "DELETE", photoId: string, variant: PhotoVariant, data?: Buffer) {
  const { endpoint, bucket, accessKeyId, secretAccessKey } = storageConfig();
  const client = new AwsClient({ accessKeyId, secretAccessKey, region: PHOTO_STORAGE.region, service: PHOTO_STORAGE.service });
  const url = `${endpoint}/${bucket}/${PHOTO_STORAGE.prefix}/${photoId}/${variant}`;
  const body = data ? new Uint8Array(data) : undefined;
  let status: number | string = "no response";

  for (let attempt = 0; attempt < PHOTO_STORAGE.attempts; attempt += 1) {
    const { headers } = await client.sign(url, {
      method,
      headers: body ? { "Content-Type": "application/octet-stream" } : undefined,
    });
    const response = await fetch(url, {
      method,
      headers,
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(PHOTO_STORAGE.timeoutMs),
    }).catch(() => null);

    if (response?.ok) {
      return response;
    }

    status = response?.status ?? "no response";

    if (response && response.status < 500 && response.status !== 429) {
      break;
    }
  }

  console.error(`Photo storage ${method} failed with ${status}.`);
  throw new PhotoError("unavailable", 503);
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
