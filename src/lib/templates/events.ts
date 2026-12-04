import { isDateKey } from "@/lib/utils/date";
import type { DatedEvent } from "@/types/templates/events";

const EVENT_LINE_PATTERN = /^(\d{4}-\d{2}-\d{2})\s+(.+)$/;

export function parseEventLines(text: string): DatedEvent[] {
  return text
    .split("\n")
    .map((line) => line.trim().match(EVENT_LINE_PATTERN))
    .flatMap((match) =>
      match && isDateKey(match[1]) ? [{ date: match[1], name: match[2].trim() }] : [],
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}
