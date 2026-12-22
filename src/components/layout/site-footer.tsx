import Link from "next/link";

import { GithubMark } from "@/components/brand/github-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { AUTHOR, BUY_ME_A_COFFEE_URL, GITHUB_REPO, PROJECT_COPY } from "@/constants/app/project";
import { ROUTES } from "@/constants/app/routes";
import { FOOTER_COPY, PAGE_CONTAINER_CLASS, TEXT_LINK_CLASS } from "@/constants/app/shell";
import { APP_NAME } from "@/constants/app/site";
import { cn } from "@/lib/utils";

const LINK_CLASS =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:min-h-8";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className={cn(PAGE_CONTAINER_CLASS, "flex flex-col gap-6 py-10 text-sm md:flex-row md:items-start md:justify-between")}>
        <div className="flex flex-col gap-1.5">
          <p className="font-semibold">{APP_NAME}</p>
          <p className="text-muted-foreground">{FOOTER_COPY.license}</p>
          <p className="text-muted-foreground">
            {FOOTER_COPY.madeBy}{" "}
            <a href={AUTHOR.url} target="_blank" rel="noreferrer" className={TEXT_LINK_CLASS}>
              {AUTHOR.name}
            </a>
          </p>
        </div>
        <nav aria-label={FOOTER_COPY.nav} className="flex flex-wrap items-center gap-x-5 md:justify-end">
          <Link href={ROUTES.templates} className={LINK_CLASS}>
            {FOOTER_COPY.templates}
          </Link>
          <Link href={ROUTES.guide} className={LINK_CLASS}>
            {FOOTER_COPY.guide}
          </Link>
          <Link href={ROUTES.privacy} className={LINK_CLASS}>
            {FOOTER_COPY.privacy}
          </Link>
          <Link href={ROUTES.terms} className={LINK_CLASS}>
            {FOOTER_COPY.terms}
          </Link>
          <a href={BUY_ME_A_COFFEE_URL} target="_blank" rel="noreferrer" className={LINK_CLASS}>
            {FOOTER_COPY.buyMeACoffee}
          </a>
          <a href={GITHUB_REPO.url} target="_blank" rel="noreferrer" className={LINK_CLASS}>
            <GithubMark className="size-4" />
            {PROJECT_COPY.sourceCode}
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </footer>
  );
}
