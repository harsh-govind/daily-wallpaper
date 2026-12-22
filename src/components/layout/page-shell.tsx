import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
import { cn } from "@/lib/utils";
import type { PageShellProps } from "@/types/components/common";

export function PageShell({ className, wide = false, busy, children }: PageShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main
        id="main-content"
        aria-busy={busy}
        className={cn("flex-1", !wide && [PAGE_CONTAINER_CLASS, "pt-8 pb-20 sm:pt-12 sm:pb-24"], className)}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
