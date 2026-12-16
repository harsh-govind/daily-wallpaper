import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { ToggleControlProps } from "@/types/components/templates";

export function ToggleControl({ field, value, onChange }: ToggleControlProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-1">
        <Label htmlFor={field.key} className="text-sm font-semibold">
          {field.label}
        </Label>
        {field.hint ? <p className="text-xs leading-relaxed text-muted-foreground">{field.hint}</p> : null}
      </div>
      <Switch id={field.key} checked={value} onCheckedChange={onChange} />
    </div>
  );
}
