import type { FieldGroupProps } from "@/types/components/templates";

export function FieldGroup({ title, children }: FieldGroupProps) {
  return (
    <section className="flex flex-col gap-5 border-t pt-6">
      <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{title}</h2>
      {children}
    </section>
  );
}
