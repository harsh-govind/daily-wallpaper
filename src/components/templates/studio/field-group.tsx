import { FALLBACK_GROUP_ICON, GROUP_ICONS } from "@/constants/templates/group-icons";
import type { FieldGroupProps } from "@/types/components/templates";

export function FieldGroup({ title, children }: FieldGroupProps) {
  const Icon = GROUP_ICONS[title as keyof typeof GROUP_ICONS] ?? FALLBACK_GROUP_ICON;

  return (
    <section className="mb-4 flex break-inside-avoid flex-col gap-5 rounded-xl border bg-card p-5 shadow-xs">
      <h2 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        <span className="grid size-6 place-items-center rounded-md bg-muted text-foreground">
          <Icon className="size-3.5" />
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
