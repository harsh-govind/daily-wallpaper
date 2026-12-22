import { CARD_CLASS } from "@/constants/app/shell";
import { cn } from "@/lib/utils";
import type { SettingsSectionProps } from "@/types/components/common";

export function SettingsSection({ title, description, tone = "default", action, children }: SettingsSectionProps) {
  return (
    <section className={cn(CARD_CLASS, "p-5 sm:p-6", tone === "danger" && "border-destructive/40")}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold tracking-[-0.01em]">{title}</h2>
          <p className="mt-1 max-w-[60ch] text-[15px] leading-relaxed text-pretty text-muted-foreground">{description}</p>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children ? <div className="mt-6 flex min-w-0 flex-col gap-5">{children}</div> : null}
    </section>
  );
}
