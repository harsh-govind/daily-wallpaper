const COMPACT_FORMAT = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export function formatCompactCount(count: number) {
  return COMPACT_FORMAT.format(count);
}
