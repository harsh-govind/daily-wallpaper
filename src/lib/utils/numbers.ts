export function parseNonNegativeInteger(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }

  const number = Number.parseInt(value.replaceAll(",", ""), 10);

  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function formatLargeNumber(value: number) {
  const rounded = Math.floor(value);

  if (rounded >= 1e9) return `${(rounded / 1e9).toFixed(2)} billion`;
  if (rounded >= 1e7) return `${(rounded / 1e6).toFixed(1)} million`;
  return rounded.toLocaleString("en-US");
}
