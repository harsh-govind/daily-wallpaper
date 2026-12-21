import { Coffee, Heart } from "lucide-react";
import Link from "next/link";

import { GithubMark } from "@/components/brand/github-mark";
import { AUTHOR, BUY_ME_A_COFFEE_URL, GITHUB_REPO, PROJECT_COPY } from "@/constants/app/project";
import { ROUTES } from "@/constants/app/routes";
import { FOOTER_COPY, LABEL_CLASS } from "@/constants/app/shell";
import { APP_NAME, SITE_DOMAIN, SITE_URL } from "@/constants/app/site";
import { cn } from "@/lib/utils";
import type { SiteFooterProps } from "@/types/components/common";

export function SiteFooter({ className, children }: SiteFooterProps) {
  return (
    <footer className={cn("mx-auto w-full max-w-[1360px] px-[clamp(18px,3.5vw,40px)]", className)}>
      <div className="grid grid-cols-1 gap-6 border-t-2 border-foreground pt-6 pb-10 text-[15px] md:grid-cols-12 md:gap-5">
        <div className="flex flex-col gap-2 md:col-span-5">
          <p className="flex flex-wrap items-center gap-1.5">
            {FOOTER_COPY.madeWith}
            <Heart className="size-3.5 fill-signal text-signal" aria-label={FOOTER_COPY.love} />
            {FOOTER_COPY.by}
            <a
              href={AUTHOR.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline decoration-1 underline-offset-[3px] hover:text-signal"
            >
              {AUTHOR.name}
            </a>
          </p>
          <p className={cn(LABEL_CLASS, "text-muted-foreground")}>
            {APP_NAME} ·{" "}
            <a href={SITE_URL} className="hover:text-foreground">
              {SITE_DOMAIN}
            </a>{" "}
            · {FOOTER_COPY.license}
          </p>
        </div>
        <nav className={cn(LABEL_CLASS, "flex flex-wrap gap-x-6 gap-y-3 md:col-span-7 md:justify-end md:self-start")}>
          <Link href={ROUTES.templates} className="hover:text-signal">
            {FOOTER_COPY.templates}
          </Link>
          <Link href={ROUTES.guide} className="hover:text-signal">
            {FOOTER_COPY.guide}
          </Link>
          <Link href={ROUTES.privacy} className="hover:text-signal">
            {FOOTER_COPY.privacy}
          </Link>
          <Link href={ROUTES.terms} className="hover:text-signal">
            {FOOTER_COPY.terms}
          </Link>
          <a href={BUY_ME_A_COFFEE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-signal">
            <Coffee className="size-3.5" />
            {FOOTER_COPY.buyMeACoffee}
          </a>
          <a href={GITHUB_REPO.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-signal">
            <GithubMark className="size-3.5" />
            {PROJECT_COPY.sourceCode}
          </a>
        </nav>
        {children ? <div className="md:col-span-12">{children}</div> : null}
      </div>
    </footer>
  );
}
