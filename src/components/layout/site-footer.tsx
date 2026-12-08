import Link from "next/link";

import { ROUTES } from "@/constants/app/routes";
import { APP_NAME } from "@/constants/app/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>{APP_NAME}</p>
        <nav className="flex gap-5">
          <Link href={ROUTES.templates} className="hover:text-foreground">
            Templates
          </Link>
          <Link href={ROUTES.wallpapers} className="hover:text-foreground">
            My wallpapers
          </Link>
        </nav>
      </div>
    </footer>
  );
}
