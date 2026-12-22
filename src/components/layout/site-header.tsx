"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { Logo } from "@/components/brand/logo";
import { GithubStarButton } from "@/components/layout/github-star-button";
import { UserMenu } from "@/components/layout/user-menu";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { HEADER_COPY, HEADER_NAV, PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
import { ROUTES } from "@/constants/app/routes";
import { APP_NAME } from "@/constants/app/site";
import { useAuth } from "@/hooks/auth/use-auth";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();
  const links = HEADER_NAV.filter((item) => !item.authOnly || isAuthenticated);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className={cn(PAGE_CONTAINER_CLASS, "flex h-16 items-center gap-1 sm:gap-2")}>
        <Link
          href={ROUTES.landing}
          aria-label={HEADER_COPY.home}
          className="mr-1 flex shrink-0 items-center gap-2.5 rounded-lg text-[17px] font-bold tracking-[-0.02em] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:mr-4"
        >
          <Logo className="size-8" />
          <span className="max-sm:hidden">{APP_NAME}</span>
        </Link>
        <nav aria-label={HEADER_COPY.primaryNav} className="flex min-w-0 items-center">
          {links.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center rounded-lg px-2.5 text-[15px] font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:px-3",
                  active && "font-semibold text-foreground",
                  item.menuOnMobile && isAuthenticated && "max-sm:hidden",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <GithubStarButton />
          <ThemeToggle className="max-[419px]:hidden" />
          {isLoading ? (
            <span className="size-10" />
          ) : isAuthenticated ? (
            <UserMenu />
          ) : (
            <GoogleLoginButton label={HEADER_COPY.signIn} size="sm" variant="outline" returnHere />
          )}
        </div>
      </div>
    </header>
  );
}
