import { Check } from "lucide-react";

import type { SetupStatusProps } from "@/types/components/shortcuts";

export function SetupStatus({ title, note }: SetupStatusProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-accent p-4 text-accent-foreground">
      <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={2.5} />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-sm">{note}</p>
      </div>
    </div>
  );
}
