import { FormField } from "@/components/home/wallpaper-form/form-field";
import { THEMES } from "@/constants/wallpaper/themes";
import { cn } from "@/lib/utils";
import type { ThemePickerProps } from "@/types/components/home";

export function ThemePicker({ value, onChange }: ThemePickerProps) {
  return (
    <FormField label="Theme">
      <div className="flex flex-wrap gap-2">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => onChange(theme.id)}
            aria-pressed={theme.id === value}
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
              theme.id === value ? "border-foreground" : "hover:bg-muted",
            )}
          >
            <span className="flex gap-0.5">
              {theme.levels.slice(1).map((color) => (
                <span
                  key={color}
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
              ))}
            </span>
            {theme.label}
          </button>
        ))}
      </div>
    </FormField>
  );
}
