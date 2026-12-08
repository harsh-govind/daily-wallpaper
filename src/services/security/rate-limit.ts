import { RATE_LIMIT_CLEANUP_CHANCE, RATE_LIMIT_ERROR } from "@/constants/app/rate-limits";
import { prisma } from "@/lib/db/prisma";
import type { RateLimitResult, RateLimitRow, RateLimitRule } from "@/types/app/rate-limit";

export async function consumeRateLimit(bucket: string, identifier: string, rule: RateLimitRule): Promise<RateLimitResult> {
  const key = `${bucket}:${identifier}`;

  try {
    const [row] = await prisma.$queryRaw<RateLimitRow[]>`
      INSERT INTO "RateLimit" ("key", "count", "resetAt")
      VALUES (${key}, 1, (now() AT TIME ZONE 'UTC') + make_interval(secs => ${rule.windowSeconds}))
      ON CONFLICT ("key") DO UPDATE SET
        "count" = CASE WHEN "RateLimit"."resetAt" <= (now() AT TIME ZONE 'UTC') THEN 1 ELSE "RateLimit"."count" + 1 END,
        "resetAt" = CASE WHEN "RateLimit"."resetAt" <= (now() AT TIME ZONE 'UTC') THEN EXCLUDED."resetAt" ELSE "RateLimit"."resetAt" END
      RETURNING "count", "resetAt"`;

    if (Math.random() < RATE_LIMIT_CLEANUP_CHANCE) {
      await prisma.rateLimit.deleteMany({ where: { resetAt: { lt: new Date() } } });
    }

    return {
      allowed: row.count <= rule.limit,
      remaining: Math.max(0, rule.limit - row.count),
      retryAfterSeconds: Math.max(1, Math.ceil((row.resetAt.getTime() - Date.now()) / 1000)),
    };
  } catch {
    return { allowed: true, remaining: rule.limit, retryAfterSeconds: 0 };
  }
}

export function rateLimitedResponse(result: RateLimitResult) {
  return Response.json(
    { error: RATE_LIMIT_ERROR },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } },
  );
}
