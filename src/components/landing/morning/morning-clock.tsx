import { MORNING_STEPS } from "@/constants/landing/morning";
import { clockColumns } from "@/lib/landing/morning";
import type { MorningClockProps } from "@/types/landing/morning";

export function MorningClock({ step }: MorningClockProps) {
  const columns = clockColumns(MORNING_STEPS.map((entry) => entry.time));

  return (
    <span className="inline-flex">
      {columns.map((column, index) =>
        column.values.length === 1 ? (
          <span key={index}>{column.values[0]}</span>
        ) : (
          <span key={index} className="inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-150 ease-lp-out group-data-[push=end]/morning:duration-0"
              style={{ translate: `0 ${-(column.positions[step] ?? 0)}em` }}
            >
              {column.values.map((value, valueIndex) => (
                <span key={valueIndex} className="h-[1em]">
                  {value}
                </span>
              ))}
            </span>
          </span>
        ),
      )}
    </span>
  );
}
