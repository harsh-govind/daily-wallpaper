import { INDIA_FLAG_COLORS } from "@/constants/app/project";
import type { IndiaFlagProps } from "@/types/components/brand";

export function IndiaFlag({ className, label }: IndiaFlagProps) {
  return (
    <svg viewBox="0 0 30 20" role="img" aria-label={label} className={className}>
      <rect width="30" height="20" rx="2" fill={INDIA_FLAG_COLORS.white} />
      <path d="M2 0h26a2 2 0 0 1 2 2v4.67H0V2a2 2 0 0 1 2-2Z" fill={INDIA_FLAG_COLORS.saffron} />
      <path d="M0 13.33h30V18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-4.67Z" fill={INDIA_FLAG_COLORS.green} />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke={INDIA_FLAG_COLORS.navy} strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.55" fill={INDIA_FLAG_COLORS.navy} />
    </svg>
  );
}
