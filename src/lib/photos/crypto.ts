import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

import { PHOTO_CRYPTO } from "@/constants/photos/photo";

const { algorithm, version, keyBytes, ivBytes, tagBytes } = PHOTO_CRYPTO;
const HEADER_BYTES = 1 + ivBytes + tagBytes;

export function parseMasterKey(value: string | undefined): Buffer | null {
  const key = Buffer.from(value ?? "", "base64");
  return key.length === keyBytes ? key : null;
}

export function createPhotoKey() {
  return randomBytes(keyBytes);
}

export function encrypt(data: Uint8Array, key: Uint8Array, context: string) {
  const iv = randomBytes(ivBytes);
  const cipher = createCipheriv(algorithm, key, iv, { authTagLength: tagBytes });
  cipher.setAAD(Buffer.from(context));
  const body = Buffer.concat([cipher.update(data), cipher.final()]);

  return Buffer.concat([Buffer.from([version]), iv, cipher.getAuthTag(), body]);
}

export function decrypt(sealed: Uint8Array, key: Uint8Array, context: string) {
  if (sealed.length < HEADER_BYTES || sealed[0] !== version) {
    throw new Error("Unreadable photo data.");
  }

  const decipher = createDecipheriv(algorithm, key, sealed.subarray(1, 1 + ivBytes), { authTagLength: tagBytes });
  decipher.setAAD(Buffer.from(context));
  decipher.setAuthTag(sealed.subarray(1 + ivBytes, HEADER_BYTES));

  return Buffer.concat([decipher.update(sealed.subarray(HEADER_BYTES)), decipher.final()]);
}
