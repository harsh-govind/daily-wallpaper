import { seededRandom } from "@/lib/templates/sample";
import { isoWeekNumber, yearOfDateKey } from "@/lib/utils/date";

export function rotationIndex(dateKey: string, count: number, rotation: "daily" | "weekly", salt = "") {
  if (count <= 0) {
    return 0;
  }

  const seed = rotation === "weekly" ? `${yearOfDateKey(dateKey)}-w${isoWeekNumber(dateKey)}` : dateKey;
  return Math.floor(seededRandom(`${salt}:${seed}`)() * count);
}
