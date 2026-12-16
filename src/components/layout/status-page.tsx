import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { LABEL_CLASS, NUMERAL_CLASS, PAGE_CONTAINER_CLASS, STATUS_COPY } from "@/constants/app/shell";
import { APP_NAME } from "@/constants/app/site";
import { cn } from "@/lib/utils";
import type { StatusPageProps } from "@/types/components/common";
import { SignalStop } from "@/components/brand/signal-stop";

export function StatusPage({ code, numeral, title, description, action }: StatusPageProps) {
  return (
    <main id="main-content" className={cn(PAGE_CONTAINER_CLASS, "min-h-screen bg-background pt-5 pb-16 text-foreground")}>
      <div className="flex items-baseline justify-between gap-4 border-b-2 border-foreground pb-3.5">
        <Link href={ROUTES.landing} className="text-[17px] font-extrabold tracking-[-0.02em] hover:text-signal">
          {APP_NAME}
        </Link>
        <span className={cn(LABEL_CLASS, "text-muted-foreground")}>{code}</span>
      </div>
      <div className="grid flex-1 grid-cols-1 gap-10 pt-10 md:grid-cols-12 md:gap-5 md:pt-16">
        <p
          aria-hidden="true"
          className={cn(NUMERAL_CLASS, "-ml-[0.06em] text-[clamp(140px,26vw,380px)] md:col-span-7")}
        >
          {numeral ?? code}
          <SignalStop />
        </p>
        <div className="flex flex-col gap-5 border-t border-foreground pt-3 md:col-span-4 md:col-start-9 md:self-end">
          <h1 className="text-[clamp(30px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.04em]">{title}</h1>
          <p className="text-[17px] leading-relaxed text-muted-foreground">{description}</p>
          <div className="flex flex-wrap gap-2">
            {action}
            <Button variant={action ? "outline" : "default"} size="lg" asChild>
              <Link href={ROUTES.landing}>{STATUS_COPY.home}</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
