import { seededRandom } from "@/lib/templates/sample";
import type { PatternTile } from "@/types/templates/pattern";

export function patternTiles(seed: string, columns: number, rows: number): PatternTile[] {
  const random = seededRandom(seed);

  return Array.from({ length: columns * rows }, (_, index) => ({
    column: index % columns,
    row: Math.floor(index / columns),
    roll: random(),
    pick: Math.floor(random() * 1000),
  }));
}
