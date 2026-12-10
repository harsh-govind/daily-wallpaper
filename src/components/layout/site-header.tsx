"use client";

import { Bookmark, LayoutGrid } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/brand/brand-mark";
import { GoogleLoginButton } from "@/components/auth/google-login-button";
import { GithubStarButton } from "@/components/layout/github-star-button";
import { UserMenu } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/constants/app/site";
import { ROUTES } from "@/constants/app/routes";
import { useAuth } from "@/hooks/auth/use-auth";
import { cn } from "@/lib/utils";
import type { SiteHeaderProps } from "@/types/components/common";

export function SiteHeader({ className }: SiteHeaderProps) {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <header className={cn("flex items-center justify-between gap-4", className)}>
      <Link href={ROUTES.landing} className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap">
        <span className="overflow-hidden rounded-lg ring-1 ring-border">
          <BrandMark size={28} />
        </span>
        {APP_NAME}
      </Link>
      <nav className="flex items-center gap-2">
        <GithubStarButton />
        <Button variant="outline" size="sm" asChild>
          <Link href={ROUTES.templates} aria-label="Templates">
            <LayoutGrid />
            <span className="max-sm:hidden">Templates</span>
          </Link>
        </Button>
        {isLoading ? null : isAuthenticated ? (
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href={ROUTES.wallpapers} aria-label="My wallpapers">
                <Bookmark />
                <span className="max-sm:hidden">My wallpapers</span>
              </Link>
            </Button>
            <UserMenu />
          </>
        ) : (
          <GoogleLoginButton label="Sign in" size="sm" variant="outline" returnHere />
        )}
      </nav>
    </header>
  );
}
