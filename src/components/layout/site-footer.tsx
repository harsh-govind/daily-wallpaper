import Link from "next/link";

import { ROUTES } from "@/constants/app/routes";
import { APP_NAME, SITE_DOMAIN, SITE_URL } from "@/constants/app/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {APP_NAME} ·{" "}
          <a href={SITE_URL} className="hover:text-foreground">
            {SITE_DOMAIN}
          </a>
        </p>
        <nav className="flex gap-5">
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
        </nav>
      </div>
    </footer>
  );
}
