import { cn } from "@/lib/utils";
import type { SettingsSectionProps } from "@/types/components/common";

export function SettingsSection({ title, description, tone = "default", children }: SettingsSectionProps) {
  return (
    <section
      className={cn(
        "grid grid-cols-1 gap-5 border-t-2 pt-4 pb-12 md:grid-cols-12 md:gap-5",
        tone === "danger" ? "border-signal" : "border-foreground",
      )}
    >
      <div className="flex flex-col gap-2 md:col-span-4">
        <h2 className={cn("text-2xl leading-tight font-bold tracking-[-0.03em]", tone === "danger" && "text-signal")}>{title}</h2>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="flex min-w-0 flex-col gap-4 md:col-span-6 md:col-start-6">{children}</div>
    </section>
  );
}
