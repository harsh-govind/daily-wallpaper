export function clampNumber(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function parsePositiveInteger(value: string | null | undefined): number | null {
  if (!value) {
    return null;
  }

  const number = Number.parseInt(value, 10);

  return Number.isFinite(number) && number > 0 ? number : null;
}

export function parseNonNegativeInteger(
  value: string | null | undefined,
): number | null {
  if (!value) {
    return null;
  }

  const number = Number.parseInt(value.replaceAll(",", ""), 10);

  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function toNumber(value: unknown): number {
  const number = Number(value);

  return Number.isFinite(number) ? number : 0;
}
