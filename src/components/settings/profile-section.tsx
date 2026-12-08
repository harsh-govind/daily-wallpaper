"use client";

import Image from "next/image";
import { useState } from "react";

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
  const [message, setMessage] = useState<string | null>(null);
  const trimmed = name.trim();
  const dirty = trimmed !== (profile.name ?? "");

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setMessage(null);

    try {
      onSaved(await updateProfile({ name: trimmed }));
      setMessage(PROFILE_MESSAGES.saved);
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : PROFILE_MESSAGES.saveFailed);
    } finally {
      setPending(false);
    }
  }

  return (
    <SettingsSection title="Profile" description="Your name and picture come from Google when you first sign in.">
      <div className="flex items-center gap-4">
        <div className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-lg font-medium">
          {profile.image ? (
            <Image src={profile.image} alt="" fill unoptimized sizes="56px" referrerPolicy="no-referrer" />
          ) : (
            initials(profile.name ?? profile.email ?? "")
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{profile.name ?? "Unnamed"}</p>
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
            onChange={(event) => {
              setName(event.target.value);
              setMessage(null);
            }}
          />
          <Button type="submit" disabled={!dirty || !trimmed || pending}>
            Save
          </Button>
        </div>
        {message ? <p className="text-xs text-muted-foreground">{message}</p> : null}
      </form>
    </SettingsSection>
  );
}
