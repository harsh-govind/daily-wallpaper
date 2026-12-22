"use client";

import { Download, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/page-shell";
import { DefaultsSection } from "@/components/settings/defaults-section";
import { DeviceLinkSection } from "@/components/settings/device-link-section";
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
import { PAGE_TITLE_CLASS, SETTINGS_COPY } from "@/constants/app/shell";
import { PROFILE_MESSAGES } from "@/constants/profile/profile";
import { useAuth } from "@/hooks/auth/use-auth";
import { deleteAccount } from "@/lib/profile/api-client";
import { formatMemberSince } from "@/lib/profile/format";
import type { SettingsProps } from "@/types/components/settings";

export function Settings({ profile: initialProfile, origin, deviceKey }: SettingsProps) {
  const { signOutUser } = useAuth();
  const [profile, setProfile] = useState(initialProfile);
  const [deleting, setDeleting] = useState(false);

  async function removeAccount() {
    setDeleting(true);

    try {
      await deleteAccount();
      await signOutUser();
    } catch (caught) {
      setDeleting(false);
      toast.error(caught instanceof Error ? caught.message : PROFILE_MESSAGES.deleteFailed);
    }
  }

  const deleteDialog = (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" disabled={deleting}>
          <Trash2 />
          {deleting ? SETTINGS_COPY.deleting : SETTINGS_COPY.deleteAction}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{PROFILE_MESSAGES.deleteTitle}</AlertDialogTitle>
          <AlertDialogDescription>{PROFILE_MESSAGES.deleteDescription}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{SETTINGS_COPY.cancel}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={removeAccount}>
            {SETTINGS_COPY.deleteForever}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  return (
    <PageShell>
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <header className="mb-3">
          <h1 className={PAGE_TITLE_CLASS}>{SETTINGS_COPY.title}</h1>
          <p className="mt-2 text-pretty text-muted-foreground" suppressHydrationWarning>
            {SETTINGS_COPY.summary(
              profile.wallpaperCount,
              profile.fetchCount.toLocaleString("en-US"),
              formatMemberSince(profile.createdAt),
            )}
          </p>
        </header>

        <ProfileSection profile={profile} onSaved={setProfile} />
        <DefaultsSection profile={profile} onSaved={setProfile} />
        <DeviceLinkSection origin={origin} deviceKey={deviceKey} />
        <SettingsSection
          title={SETTINGS_COPY.dataTitle}
          description={SETTINGS_COPY.dataDescription}
          action={
            <Button variant="outline" asChild>
              <a href={API_ROUTES.profileExport} download>
                <Download />
                {SETTINGS_COPY.export}
              </a>
            </Button>
          }
        />
        <SettingsSection
          title={SETTINGS_COPY.sessionTitle}
          description={SETTINGS_COPY.sessionDescription}
          action={<LogoutButton />}
        />
        <SettingsSection
          title={SETTINGS_COPY.deleteTitle}
          description={SETTINGS_COPY.deleteDescription}
          tone="danger"
          action={deleteDialog}
        />
      </div>
    </PageShell>
  );
}
