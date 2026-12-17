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
import { LABEL_CLASS, NUMERAL_CLASS, SETTINGS_COPY } from "@/constants/app/shell";
import { PROFILE_MESSAGES } from "@/constants/profile/profile";
import { useAuth } from "@/hooks/auth/use-auth";
import { deleteAccount } from "@/lib/profile/api-client";
import { formatMemberSince } from "@/lib/profile/format";
import { cn } from "@/lib/utils";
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

  const stats = [
    { value: String(profile.wallpaperCount), label: SETTINGS_COPY.saved },
    { value: profile.fetchCount.toLocaleString("en-US"), label: SETTINGS_COPY.fetches },
  ];

  return (
    <PageShell>
      <header className="grid grid-cols-1 gap-8 pt-10 pb-16 md:grid-cols-12 md:gap-5 md:pt-14 md:pb-20">
        <div className="flex flex-col gap-6 md:col-span-6">
          <div className={cn(LABEL_CLASS, "flex justify-between gap-4 border-t border-foreground pt-2 text-muted-foreground")}>
            <span>{SETTINGS_COPY.label}</span>
            <span suppressHydrationWarning>{SETTINGS_COPY.memberSince(formatMemberSince(profile.createdAt))}</span>
          </div>
          <h1 className="text-[clamp(40px,5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.05em]">{SETTINGS_COPY.title}</h1>
        </div>
        <dl className="grid grid-cols-2 gap-5 md:col-span-5 md:col-start-8 md:self-end">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-t border-foreground pt-3">
              <dt className={cn(LABEL_CLASS, "mt-4 text-muted-foreground")}>{stat.label}</dt>
              <dd className={cn(NUMERAL_CLASS, "text-[clamp(56px,7vw,104px)]")}>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <DeviceLinkSection origin={origin} deviceKey={deviceKey} />
      <ProfileSection profile={profile} onSaved={setProfile} />
      <DefaultsSection profile={profile} onSaved={setProfile} />

      <SettingsSection title={SETTINGS_COPY.dataTitle} description={SETTINGS_COPY.dataDescription}>
        <Button variant="outline" className="self-start" asChild>
          <a href={API_ROUTES.profileExport} download>
            <Download />
            {SETTINGS_COPY.export}
          </a>
        </Button>
      </SettingsSection>

      <SettingsSection title={SETTINGS_COPY.sessionTitle} description={SETTINGS_COPY.sessionDescription}>
        <div>
          <LogoutButton />
        </div>
      </SettingsSection>

      <SettingsSection title={SETTINGS_COPY.deleteTitle} description={SETTINGS_COPY.deleteDescription} tone="danger">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" className="self-start" disabled={deleting}>
              <Trash2 />
              {deleting ? SETTINGS_COPY.deleting : SETTINGS_COPY.deleteTitle}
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
      </SettingsSection>
    </PageShell>
  );
}
