import type { RateLimitRule } from "@/types/app/rate-limit";

export const RATE_LIMITS = {
  preview: { limit: 90, windowSeconds: 60 },
  thumbnail: { limit: 400, windowSeconds: 60 },
  savedImage: { limit: 30, windowSeconds: 60 },
  shareCard: { limit: 30, windowSeconds: 60 },
  photoUpload: { limit: 20, windowSeconds: 3600 },
  photoRead: { limit: 120, windowSeconds: 60 },
  mutation: { limit: 40, windowSeconds: 60 },
} as const satisfies Record<string, RateLimitRule>;

export const RATE_LIMIT_CLEANUP_CHANCE = 0.01;

export const RATE_LIMIT_ERROR = "Too many requests. Try again in a moment.";

export const UNKNOWN_CLIENT = "unknown";
