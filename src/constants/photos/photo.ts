export const PHOTO_LIMITS = {
  perUser: 10,
  uploadBytes: 9 * 1024 * 1024,
  pixels: 20_000_000,
  minSide: 400,
  maxSide: 5120,
  clientPixels: 16_000_000,
  previewSide: 960,
} as const;

export const PHOTO_QUALITY = { client: [0.92, 0.82, 0.65], stored: 88, preview: 80, wallpaper: 90 } as const;

export const PHOTO_CONTENT_TYPE = "image/jpeg";

export const PHOTO_CLEANUP = { uploadGraceMs: 60 * 60 * 1000, batch: 20 } as const;

export const PHOTO_CRYPTO = { algorithm: "aes-256-gcm", version: 1, keyBytes: 32, ivBytes: 12, tagBytes: 16 } as const;

export const PHOTO_STORAGE = { region: "auto", service: "s3", timeoutMs: 8_000, attempts: 3, prefix: "photos" } as const;

export const PHOTO_WORK = { concurrent: 1, waiting: 12 } as const;

export const PHOTO_ERRORS = {
  unavailable: "Photos aren't available right now. Try again later.",
  busy: "Too many photos are being processed. Try again in a moment.",
  tooLarge: "That photo is too large.",
  invalid: "That file isn't a photo we can read. Try a different one.",
  tooSmall: `Use a photo at least ${PHOTO_LIMITS.minSide} pixels on each side.`,
  tooMany: `You can keep up to ${PHOTO_LIMITS.perUser} photos. Delete one to make room.`,
  notFound: "Photo not found.",
} as const;
