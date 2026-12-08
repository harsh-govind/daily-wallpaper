import { SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT, SWPC_KP_FORECAST_URL } from "@/constants/templates/sources/api";
import type { KpReading } from "@/types/templates/sources";

type KpEntry = {
  time_tag?: unknown;
  kp?: unknown;
  observed?: unknown;
};

function readingKind(value: unknown): KpReading["kind"] {
  return value === "observed" || value === "estimated" ? value : "predicted";
}

export async function fetchKpForecast(): Promise<KpReading[] | null> {
  const response = await fetch(SWPC_KP_FORECAST_URL, {
    headers: { "User-Agent": SOURCE_USER_AGENT },
    next: { revalidate: 1_800 },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!Array.isArray(payload)) {
    return null;
  }

  return payload.flatMap((entry: KpEntry) =>
    typeof entry.time_tag === "string" && typeof entry.kp === "number"
      ? [{ time: `${entry.time_tag}Z`, kp: entry.kp, kind: readingKind(entry.observed) }]
      : [],
  );
}
