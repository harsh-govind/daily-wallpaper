"use client";

import { Download, Trash2 } from "lucide-react";
import { useState } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { DefaultsSection } from "@/components/settings/defaults-section";
import { LogoutButton } from "@/components/settings/logout-button";
import { ProfileSection } from "@/components/settings/profile-section";
import { SettingsSection } from "@/components/settings/settings-section";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { API_ROUTES } from "@/constants/app/routes";
import { PROFILE_MESSAGES } from "@/constants/profile/profile";
import { useAuth } from "@/hooks/auth/use-auth";
import { deleteAccount } from "@/lib/profile/api-client";
import { formatMemberSince } from "@/lib/profile/format";
import type { SettingsProps } from "@/types/components/settings";

export function Settings({ profile: initialProfile }: SettingsProps) {
  const { signOutUser } = useAuth();
  const [profile, setProfile] = useState(initialProfile);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function removeAccount() {
    setDeleting(true);
    setDeleteError(null);

    try {
      await deleteAccount();
      await signOutUser();
    } catch (caught) {
      setDeleting(false);
      setDeleteError(caught instanceof Error ? caught.message : PROFILE_MESSAGES.deleteFailed);
    }
  }

  return (
    <main className="min-h-screen bg-background px-6 pt-5 pb-16">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <SiteHeader />
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal">Settings</h1>
          <p className="text-sm text-muted-foreground" suppressHydrationWarning>
            Member since {formatMemberSince(profile.createdAt)} · {profile.wallpaperCount} saved ·{" "}
            {profile.fetchCount.toLocaleString("en-US")} fetches
          </p>
        </header>

        <ProfileSection profile={profile} onSaved={setProfile} />
        <DefaultsSection profile={profile} onSaved={setProfile} />

        <SettingsSection title="Your data" description="Download everything we store about you as a JSON file.">
          <Button variant="outline" className="self-start" asChild>
            <a href={API_ROUTES.profileExport} download>
              <Download />
              Export data
            </a>
          </Button>
        </SettingsSection>

        <SettingsSection title="Session" description="Sign out of Wallpaper Garden on this browser.">
          <div>
            <LogoutButton />
          </div>
        </SettingsSection>

        <SettingsSection
          title="Delete account"
          description="Permanently remove your account and every saved wallpaper."
          tone="danger"
        >
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="self-start" disabled={deleting}>
                <Trash2 />
                {deleting ? "Deleting…" : "Delete account"}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{PROFILE_MESSAGES.deleteTitle}</AlertDialogTitle>
                <AlertDialogDescription>{PROFILE_MESSAGES.deleteDescription}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive" onClick={removeAccount}>
                  Delete forever
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          {deleteError ? <p className="text-sm text-destructive">{deleteError}</p> : null}
        </SettingsSection>
      </div>
    </main>
  );
}
