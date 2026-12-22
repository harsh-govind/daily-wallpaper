import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { PAGE_TITLE_CLASS, STATUS_COPY } from "@/constants/app/shell";
import type { StatusPageProps } from "@/types/components/common";

export function StatusPage({ code, title, description, action }: StatusPageProps) {
  return (
    <PageShell className="flex flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold text-muted-foreground">{code}</p>
      <h1 className={`${PAGE_TITLE_CLASS} mt-2`}>{title}</h1>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {action ?? (
          <Button size="lg" asChild>
            <Link href={ROUTES.templates}>{STATUS_COPY.templates}</Link>
          </Button>
        )}
        <Button variant="outline" size="lg" asChild>
          <Link href={ROUTES.landing}>{STATUS_COPY.home}</Link>
        </Button>
      </div>
    </PageShell>
  );
}
