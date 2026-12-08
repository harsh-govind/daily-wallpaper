import { SOURCE_TIMEOUT_MS, SOURCE_USER_AGENT, WIKIPEDIA_ON_THIS_DAY_URL } from "@/constants/templates/sources/api";
import type { OnThisDayEntry } from "@/types/templates/sources";

type WikipediaEntry = {
  year?: number;
  text?: string;
};

export async function fetchOnThisDay(kind: string, month: string, day: string): Promise<OnThisDayEntry[] | null> {
  const response = await fetch(`${WIKIPEDIA_ON_THIS_DAY_URL}/${kind}/${month}/${day}`, {
    headers: { Accept: "application/json", "User-Agent": SOURCE_USER_AGENT },
    next: { revalidate: 86_400 },
    signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
  }).catch(() => null);

  if (!response?.ok) {
    return null;
  }

  const payload = await response.json().catch(() => null);
  const entries: unknown = payload?.[kind];

  if (!Array.isArray(entries)) {
    return null;
  }

  return entries.flatMap((entry: WikipediaEntry) =>
    typeof entry.year === "number" && entry.text ? [{ year: entry.year, text: entry.text }] : [],
  );
}
