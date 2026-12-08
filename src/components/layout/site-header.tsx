"use client";

import { Bookmark, Sprout } from "lucide-react";
import Link from "next/link";

import { GoogleLoginButton } from "@/components/auth/google-login-button";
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
      <Link href={ROUTES.landing} className="flex items-center gap-2 text-sm font-semibold">
        <span className="grid size-7 place-items-center rounded-lg bg-foreground text-background">
          <Sprout className="size-4" />
        </span>
        {APP_NAME}
      </Link>
      <nav className="flex items-center gap-1">
        <Button variant="ghost" size="sm" asChild>
          <Link href={ROUTES.templates}>Templates</Link>
        </Button>
        {isLoading ? null : isAuthenticated ? (
          <Button variant="outline" size="sm" asChild>
            <Link href={ROUTES.wallpapers}>
              <Bookmark />
              My wallpapers
            </Link>
          </Button>
        ) : (
          <GoogleLoginButton label="Sign in" size="sm" variant="outline" returnHere />
        )}
      </nav>
    </header>
  );
}
