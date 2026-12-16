"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { GithubStarButton } from "@/components/layout/github-star-button";
import { TodayStampLabel } from "@/components/layout/today-stamp";
import { UserMenu } from "@/components/layout/user-menu";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ROUTES } from "@/constants/app/routes";
import { HEADER_COPY, HEADER_NAV } from "@/constants/app/shell";
import { APP_NAME } from "@/constants/app/site";
import { useAuth } from "@/hooks/auth/use-auth";
import { cn } from "@/lib/utils";
import type { SiteHeaderProps } from "@/types/components/common";

export function SiteHeader({ className }: SiteHeaderProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();
  const links = HEADER_NAV.filter((item) => !item.authOnly || isAuthenticated);

  return (
    <header
      data-site-header
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-3 border-b-2 border-foreground pb-3.5 md:grid-cols-12",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1 md:col-span-4">
        <Link href={ROUTES.landing} className="text-[17px] font-extrabold tracking-[-0.02em] whitespace-nowrap hover:text-signal">
          {APP_NAME}
        </Link>
        <TodayStampLabel className="max-sm:hidden" />
      </div>
      <nav
        aria-label={HEADER_COPY.primaryNav}
        className="col-span-2 row-start-2 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium md:col-span-5 md:row-start-1 md:col-start-5"
      >
        {links.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "underline-offset-[6px] decoration-2 hover:text-signal",
                active && "underline decoration-signal",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center justify-end gap-2 md:col-span-3 md:col-start-10">
        <GithubStarButton />
        <ThemeToggle />
        {isLoading ? (
          <span className="size-7" />
        ) : isAuthenticated ? (
          <UserMenu />
        ) : (
          <GoogleLoginButton label={HEADER_COPY.signIn} size="sm" variant="outline" returnHere />
        )}
      </div>
    </header>
  );
}
