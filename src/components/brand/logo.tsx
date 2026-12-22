import type { LogoProps } from "@/types/components/brand";

const DOTS = Array.from({ length: 9 }, (_, index) => ({
  cx: 9 + (index % 3) * 7,
  cy: 9 + Math.floor(index / 3) * 7,
}));

const TODAY = 5;

export function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" className="fill-[#0a0a0a] dark:fill-[#232927]" />
      {DOTS.map((dot, index) => (
        <circle
          key={index}
          {...dot}
          r="2.4"
          fill={index < TODAY ? "#fafafa" : index === TODAY ? "#39d353" : "#5a5a5a"}
        />
      ))}
    </svg>
  );
}
