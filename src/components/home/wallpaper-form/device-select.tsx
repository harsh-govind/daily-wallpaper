import { FormField } from "@/components/home/wallpaper-form/form-field";
import { groupModelsByYear } from "@/lib/devices/iphone";
import type { DeviceSelectProps } from "@/types/components/home";

const MODELS_BY_YEAR = [...groupModelsByYear()];

export function DeviceSelect({ value, onChange }: DeviceSelectProps) {
  return (
    <FormField label="iPhone model" htmlFor="model">
      <select
        id="model"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {MODELS_BY_YEAR.map(([year, models]) => (
          <optgroup key={year} label={String(year)}>
            {models.map((model) => (
              <option key={model.id} value={model.id}>
                {model.label} · {model.pxWidth}×{model.pxHeight}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </FormField>
  );
}
