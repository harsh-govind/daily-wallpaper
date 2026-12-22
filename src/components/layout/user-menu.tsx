"use client";

import { BookOpen, Images, LogOut, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/constants/app/routes";
import { USER_MENU_COPY } from "@/constants/app/shell";
import { useAuth } from "@/hooks/auth/use-auth";
import { initials } from "@/lib/profile/format";

export function UserMenu() {
  const { user, signOutUser } = useAuth();
  const label = user?.name ?? user?.email ?? USER_MENU_COPY.account;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon-sm" className="overflow-hidden rounded-full p-0" aria-label={USER_MENU_COPY.trigger}>
          <span className="relative grid size-full rounded-full place-items-center overflow-hidden bg-secondary text-xs font-bold">
            {user?.image ? (
              <Image src={user.image} alt="" fill unoptimized sizes="32px" referrerPolicy="no-referrer" />
            ) : (
              initials(label)
            )}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <p className="truncate text-sm font-semibold text-foreground">{user?.name ?? USER_MENU_COPY.account}</p>
          {user?.email ? <p className="truncate text-xs text-muted-foreground">{user.email}</p> : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={ROUTES.wallpapers}>
            <Images />
            {USER_MENU_COPY.wallpapers}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={ROUTES.guide}>
            <BookOpen />
            {USER_MENU_COPY.guide}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={ROUTES.settings}>
            <Settings />
            {USER_MENU_COPY.settings}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void signOutUser()}>
          <LogOut />
          {USER_MENU_COPY.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
