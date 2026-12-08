import { cn } from "@/lib/utils";
import type { SettingsSectionProps } from "@/types/components/common";

export function SettingsSection({ title, description, tone = "default", children }: SettingsSectionProps) {
  return (
    <section
      className={cn(
        "grid gap-5 rounded-2xl border bg-card p-6 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] md:gap-10",
        tone === "danger" && "border-destructive/30",
      )}
    >
      <div className="space-y-1">
        <h2 className={cn("text-base font-medium", tone === "danger" && "text-destructive")}>{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
    </section>
  );
}
