import { Label } from "@/components/ui/label";
import type { FormFieldProps } from "@/types/components/templates";

export function FormField({ label, htmlFor, labelId, hint, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      {htmlFor ? (
        <Label htmlFor={htmlFor} className="font-medium">
          {label}
        </Label>
      ) : (
        <span id={labelId} className="text-sm leading-none font-medium">
          {label}
        </span>
      )}
      {children}
      {error ? (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
      {hint ? <p className="text-[13px] leading-relaxed text-pretty text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
