import { cn } from "@/lib/utils";
import type { ToggleControlProps } from "@/types/components/templates";

export function ToggleControl({ field, value, onChange }: ToggleControlProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-1">
        <p className="text-sm font-medium">{field.label}</p>
        {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={field.label}
        onClick={() => onChange(!value)}
        className={cn(
          "relative h-6 w-10 shrink-0 rounded-full transition-colors",
          value ? "bg-foreground" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-5 rounded-full bg-background shadow transition-all",
            value ? "left-[18px]" : "left-0.5",
          )}
        />
      </button>
    </div>
  );
}
