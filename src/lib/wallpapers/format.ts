const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

const CLIENT_PATTERNS: [RegExp, string][] = [
  [/BackgroundShortcutRunner|Shortcuts|WorkflowKit/i, "iOS Shortcuts"],
  [/CFNetwork|Darwin/i, "iOS app"],
  [/Edg\//, "Edge"],
  [/Chrome\//, "Chrome"],
  [/Firefox\//, "Firefox"],
  [/Safari\//, "Safari"],
  [/curl|wget|python|node/i, "Script"],
];

export function formatRelativeTime(iso: string, now = Date.now()) {
  const seconds = Math.round((new Date(iso).getTime() - now) / 1000);
  const formatter = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });

  for (const [unit, size] of RELATIVE_UNITS) {
    if (Math.abs(seconds) >= size) {
      return formatter.format(Math.round(seconds / size), unit);
    }
  }

  return "just now";
}

export function formatTimestamp(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDuration(ms: number) {
  return ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`;
}

const CLIENT_LABELS = new Set([...CLIENT_PATTERNS.map(([, label]) => label), "Other", "Unknown"]);

export function describeClient(userAgent: string | null) {
  if (!userAgent) {
    return "Unknown";
  }

  if (CLIENT_LABELS.has(userAgent)) {
    return userAgent;
  }

  return CLIENT_PATTERNS.find(([pattern]) => pattern.test(userAgent))?.[1] ?? "Other";
}

export function isSuccessStatus(status: number | null) {
  return status !== null && status >= 200 && status < 300;
}
