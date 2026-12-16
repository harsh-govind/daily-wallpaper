"use client";

import { Contrast, Star } from "lucide-react";
import Link from "next/link";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { UserMenu } from "@/components/layout/user-menu";
import { ROUTES } from "@/constants/app/routes";
import { APP_NAME } from "@/constants/app/site";
import {
  SHEET_CONTAINER_CLASS,
  SHEET_HEADER_COPY,
  SHEET_LABEL_CLASS,
  SHEET_LINKS,
  SHEET_NAV,
} from "@/constants/landing/sheet";
import { useAuth } from "@/hooks/auth/use-auth";
import { useStarCount } from "@/hooks/project/use-star-count";
import { useTheme } from "@/hooks/theme/use-theme";
import { formatCompactCount } from "@/lib/app/format-count";
import { cn } from "@/lib/utils";
import type { SheetHeaderProps } from "@/types/landing/sheet";

export function SheetHeader({ today }: SheetHeaderProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const { theme, toggle } = useTheme();
  const stars = useStarCount();
  const starLabel = stars === null ? null : formatCompactCount(stars);
  const themeLabel = theme === "dark" ? SHEET_HEADER_COPY.toLight : SHEET_HEADER_COPY.toDark;
  const linkClass =
    "text-sm font-medium text-foreground outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground pointer-fine:hover:text-signal";

  return (
    <header className={SHEET_CONTAINER_CLASS}>
      <div className="flex items-center justify-between gap-5 border-b-2 border-foreground pt-[18px] pb-3.5 lg:grid lg:grid-cols-12">
        <Link
          href={ROUTES.landing}
          className="text-[17px] font-extrabold tracking-[-0.02em] whitespace-nowrap outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground lg:col-span-3"
        >
          {APP_NAME}
        </Link>
        <nav
          aria-label={SHEET_HEADER_COPY.nav}
          className="flex items-center gap-7 max-md:hidden lg:col-span-5 lg:col-start-4"
        >
          {SHEET_NAV.map((item) => (
            <a key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}
          <a
            href={SHEET_LINKS.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={SHEET_HEADER_COPY.githubAria(starLabel)}
            className={cn(linkClass, "flex items-center gap-1.5")}
          >
            {SHEET_HEADER_COPY.github}
            <Star aria-hidden="true" className="size-3.5 fill-current" />
            <span className="inline-block min-w-[3ch] tabular-nums">{starLabel}</span>
          </a>
        </nav>
        <div className="flex items-center justify-end gap-3 lg:col-span-4 lg:col-start-9">
          <span className={cn(SHEET_LABEL_CLASS, "tabular-nums max-xl:hidden")}>
            {SHEET_HEADER_COPY.stamp(`${today.weekdayShort} ${today.stamp}`, today.dayOfYear)}
          </span>
          <button
            type="button"
            onClick={toggle}
            aria-label={themeLabel}
            title={themeLabel}
            className={cn(
              "grid size-8 place-items-center text-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-foreground pointer-fine:hover:text-signal",
              theme === null && "invisible",
            )}
          >
            <Contrast aria-hidden="true" className="size-[18px]" />
          </button>
          {isLoading ? (
            <span aria-hidden="true" className="invisible h-8 px-3 text-sm font-semibold max-sm:hidden">
              {SHEET_HEADER_COPY.signIn}
            </span>
          ) : isAuthenticated ? (
            <UserMenu />
          ) : (
            <GoogleLoginButton
              label={SHEET_HEADER_COPY.signIn}
              size="default"
              variant="outline"
              returnHere
              className="border-2 border-foreground px-3 text-sm font-semibold max-sm:hidden"
            />
          )}
        </div>
      </div>
    </header>
  );
}
