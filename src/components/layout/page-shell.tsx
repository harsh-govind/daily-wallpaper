import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
import { cn } from "@/lib/utils";
import type { PageShellProps } from "@/types/components/common";

export function PageShell({ className, children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div className={cn(PAGE_CONTAINER_CLASS, "pt-5")}>
        <SiteHeader />
      </div>
      <main id="main-content" className={cn(PAGE_CONTAINER_CLASS, "flex-1 pb-24", className)}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
