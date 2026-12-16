import type { FieldGroupProps } from "@/types/components/templates";

export function FieldGroup({ title, number, children }: FieldGroupProps) {
  return (
    <section className="flex shrink-0 flex-col gap-5 border-t border-foreground pt-3 pb-8">
      <h2 className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.12em] uppercase">
        <span className="tabular-nums text-muted-foreground">{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
