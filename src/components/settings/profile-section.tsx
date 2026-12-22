"use client";

import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

import { SettingsSection } from "@/components/settings/settings-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PROFILE_MESSAGES, PROFILE_NAME_MAX_LENGTH } from "@/constants/profile/profile";
import { updateProfile } from "@/lib/profile/api-client";
import { initials } from "@/lib/profile/format";
import type { ProfileSectionProps } from "@/types/components/settings";

export function ProfileSection({ profile, onSaved }: ProfileSectionProps) {
  const [name, setName] = useState(profile.name ?? "");
  const [pending, setPending] = useState(false);
  const trimmed = name.trim();
  const dirty = trimmed !== (profile.name ?? "");

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);

    try {
      onSaved(await updateProfile({ name: trimmed }));
      toast.success(PROFILE_MESSAGES.saved);
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : PROFILE_MESSAGES.saveFailed);
    } finally {
      setPending(false);
    }
  }

  return (
    <SettingsSection title="Profile" description="Your name and picture come from Google when you first sign in.">
      <div className="flex items-center gap-4">
        <div className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-secondary text-lg font-semibold">
          {profile.image ? (
            <Image src={profile.image} alt="" fill unoptimized sizes="56px" referrerPolicy="no-referrer" />
          ) : (
            initials(profile.name ?? profile.email ?? "")
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold">{profile.name ?? "Unnamed"}</p>
          <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
        </div>
      </div>
      <form onSubmit={save} className="grid gap-2">
        <Label htmlFor="profile-name">Display name</Label>
        <div className="flex gap-2">
          <Input
            id="profile-name"
            value={name}
            maxLength={PROFILE_NAME_MAX_LENGTH}
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
          />
          <Button type="submit" disabled={!dirty || !trimmed || pending}>
            Save name
          </Button>
        </div>
      </form>
    </SettingsSection>
  );
}
