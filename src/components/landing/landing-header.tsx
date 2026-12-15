"use client";

import { Contrast, Star } from "lucide-react";
import Link from "next/link";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { WeekMark } from "@/components/landing/week-mark";
import { UserMenu } from "@/components/layout/user-menu";
import { GITHUB_REPO } from "@/constants/app/project";
import { ROUTES } from "@/constants/app/routes";
import { APP_NAME } from "@/constants/app/site";
import { LANDING_HEADER_COPY } from "@/constants/landing/sign";
import { useAuth } from "@/hooks/auth/use-auth";
import { useStarCount } from "@/hooks/project/use-star-count";
import { useTheme } from "@/hooks/theme/use-theme";
import { formatCompactCount } from "@/lib/app/format-count";
import { cn } from "@/lib/utils";
import type { LandingHeaderProps } from "@/types/landing/sign";

export function LandingHeader({ todayKey, className }: LandingHeaderProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const { theme, toggle } = useTheme();
  const stars = useStarCount();
  const starLabel = stars === null ? null : formatCompactCount(stars);
  const themeLabel = theme === "dark" ? LANDING_HEADER_COPY.toLight : LANDING_HEADER_COPY.toDark;
  const linkClass =
    "rounded-sm text-[15px] font-medium text-lp-ink-2 transition-[color] duration-150 ease-lp-out outline-offset-4 focus-visible:outline-2 focus-visible:outline-lp-focus pointer-fine:hover:text-lp-ink";

  return (
    <header className="h-14 border-b border-lp-line">
      <div className={cn("flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-12", className)}>
        <div className="flex items-center gap-2.5">
          <WeekMark todayKey={todayKey} />
          <Link
            href={ROUTES.landing}
            className="rounded-sm text-[15px] font-semibold whitespace-nowrap text-lp-ink outline-offset-4 focus-visible:outline-2 focus-visible:outline-lp-focus"
          >
            {APP_NAME}
          </Link>
        </div>
        <nav aria-label={LANDING_HEADER_COPY.nav} className="flex shrink-0 items-center gap-4 sm:gap-6">
          <Link href={ROUTES.templates} className={cn(linkClass, "max-md:hidden")}>
            {LANDING_HEADER_COPY.templates}
          </Link>
          <Link href={ROUTES.guide} className={cn(linkClass, "max-md:hidden")}>
            {LANDING_HEADER_COPY.guide}
          </Link>
          <a
            href={GITHUB_REPO.url}
            target="_blank"
            rel="noreferrer"
            aria-label={LANDING_HEADER_COPY.githubAria(starLabel)}
            className={cn(linkClass, "flex items-center gap-1.5")}
          >
            <span className="max-sm:hidden">{LANDING_HEADER_COPY.github}</span>
            <Star aria-hidden="true" className="size-3.5 fill-current" />
            <span className="inline-block min-w-[4ch] tabular-nums">{starLabel}</span>
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={themeLabel}
              title={themeLabel}
              className={cn(
                "grid size-8 place-items-center rounded-full text-lp-ink-2 transition-[color,scale] duration-120 ease-lp-out outline-offset-2 focus-visible:outline-2 focus-visible:outline-lp-focus active:scale-[0.97] pointer-fine:hover:text-lp-ink",
                theme === null && "invisible",
              )}
            >
              <Contrast aria-hidden="true" className="size-[18px]" />
            </button>
            {isLoading ? (
              <span aria-hidden="true" className="invisible h-8 px-3 text-[15px] font-medium max-sm:hidden">
                {LANDING_HEADER_COPY.signIn}
              </span>
            ) : isAuthenticated ? (
              <UserMenu />
            ) : (
              <GoogleLoginButton
                label={LANDING_HEADER_COPY.signIn}
                size="default"
                variant="outline"
                returnHere
                className="rounded-full px-3 text-[15px] transition-[color,background-color,scale] duration-120 ease-lp-out [text-box:trim-both_cap_alphabetic] active:scale-[0.97] max-sm:hidden"
              />
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
