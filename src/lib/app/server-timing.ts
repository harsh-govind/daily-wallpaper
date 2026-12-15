import { SERVER_TIMING } from "@/constants/templates/shared/api";

export function formatServerTiming(durationMs: number, metric: string = SERVER_TIMING.metric) {
  return `${metric};dur=${Math.max(0, Math.round(durationMs))}`;
}

export function readServerTiming(header: string | null | undefined, metric: string = SERVER_TIMING.metric) {
  if (!header) {
    return null;
  }

  for (const entry of header.split(",")) {
    const [name, ...parameters] = entry.split(";").map((part) => part.trim());

    if (name !== metric) {
      continue;
    }

    const duration = parameters.find((parameter) => parameter.startsWith("dur="));
    const value = duration ? Number(duration.slice(4)) : Number.NaN;
    return Number.isFinite(value) ? value : null;
  }

  return null;
}
