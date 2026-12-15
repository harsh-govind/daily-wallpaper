import { Heart } from "lucide-react";
import Link from "next/link";

import { GithubMark } from "@/components/brand/github-mark";
import { IndiaFlag } from "@/components/brand/india-flag";
import { AUTHOR, GITHUB_REPO, PROJECT_COPY } from "@/constants/app/project";
import { ROUTES } from "@/constants/app/routes";
import { APP_NAME, SITE_DOMAIN, SITE_URL } from "@/constants/app/site";
import { cn } from "@/lib/utils";
import type { SiteFooterProps } from "@/types/components/common";

export function SiteFooter({ className, children }: SiteFooterProps) {
  return (
    <footer className="border-t">
      <div className={cn("mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground", className)}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {APP_NAME} ·{" "}
            <a href={SITE_URL} className="hover:text-foreground">
              {SITE_DOMAIN}
            </a>
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={ROUTES.templates} className="hover:text-foreground">
              Templates
            </Link>
            <Link href={ROUTES.guide} className="hover:text-foreground">
              Setup guide
            </Link>
            <Link href={ROUTES.privacy} className="hover:text-foreground">
              Privacy
            </Link>
            <Link href={ROUTES.terms} className="hover:text-foreground">
              Terms
            </Link>
            <a href={GITHUB_REPO.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
              <GithubMark className="size-3.5" />
              {PROJECT_COPY.sourceCode}
            </a>
          </nav>
        </div>
        <p className="flex flex-wrap items-center gap-1">
          {PROJECT_COPY.madeWith}
          <Heart className="size-3.5 fill-red-500 text-red-500" aria-label={PROJECT_COPY.love} />
          {PROJECT_COPY.by}
          <a href={AUTHOR.url} target="_blank" rel="noreferrer" className="font-medium text-foreground hover:underline underline-offset-4">
            {AUTHOR.name}
          </a>
          {PROJECT_COPY.in}
          <IndiaFlag className="h-3 w-[18px] rounded-[2px] ring-1 ring-border" label={AUTHOR.country} />
        </p>
        {children}
      </div>
    </footer>
  );
}
