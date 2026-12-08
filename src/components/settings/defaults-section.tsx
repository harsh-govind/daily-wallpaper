"use client";

import { useState } from "react";

import { SettingsSection } from "@/components/settings/settings-section";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AUTO_OPTION, PROFILE_MESSAGES } from "@/constants/profile/profile";
import { groupModelsByYear } from "@/lib/devices/iphone";
import { updateProfile } from "@/lib/profile/api-client";
import { currentTimeZone } from "@/lib/utils/date";
import { supportedTimeZones, timeZoneLabel } from "@/lib/utils/time-zones";
import type { ProfileSectionProps } from "@/types/components/settings";

export function DefaultsSection({ profile, onSaved }: ProfileSectionProps) {
  const [model, setModel] = useState(profile.defaultModel ?? AUTO_OPTION);
  const [timeZone, setTimeZone] = useState(profile.timeZone ?? AUTO_OPTION);
  const [applyToAll, setApplyToAll] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [zones] = useState(supportedTimeZones);
  const [deviceZone] = useState(currentTimeZone);
  const modelGroups = [...groupModelsByYear().entries()].sort(([a], [b]) => b - a);
  const dirty =
    model !== (profile.defaultModel ?? AUTO_OPTION) || timeZone !== (profile.timeZone ?? AUTO_OPTION) || applyToAll;

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setMessage(null);

    try {
      onSaved(
        await updateProfile({
          defaultModel: model === AUTO_OPTION ? null : model,
          timeZone: timeZone === AUTO_OPTION ? null : timeZone,
          applyTimeZoneToAll: applyToAll && timeZone !== AUTO_OPTION,
        }),
      );
      setApplyToAll(false);
      setMessage(PROFILE_MESSAGES.saved);
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : PROFILE_MESSAGES.saveFailed);
    } finally {
      setPending(false);
    }
  }

  function change(setter: (value: string) => void) {
    return (value: string) => {
      setter(value);
      setMessage(null);
    };
  }

  return (
    <SettingsSection
      title="Defaults"
      description="Used when you start a new wallpaper. Each wallpaper can still override them."
    >
      <form onSubmit={save} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="default-model">iPhone model</Label>
          <Select value={model} onValueChange={change(setModel)}>
            <SelectTrigger id="default-model" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={AUTO_OPTION}>Detect automatically</SelectItem>
              <SelectSeparator />
              {modelGroups.map(([year, models]) => (
                <SelectGroup key={year}>
                  <SelectLabel>{year}</SelectLabel>
                  {models.map((device) => (
                    <SelectItem key={device.id} value={device.id}>
                      {device.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="default-time-zone">Time zone</Label>
          <Select value={timeZone} onValueChange={change(setTimeZone)}>
            <SelectTrigger id="default-time-zone" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={AUTO_OPTION}>This device ({timeZoneLabel(deviceZone)})</SelectItem>
              <SelectSeparator />
              {zones.map((zone) => (
                <SelectItem key={zone} value={zone}>
                  {timeZoneLabel(zone)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">Decides when “today” starts on your wallpapers.</p>
        </div>

        {timeZone !== AUTO_OPTION && profile.wallpaperCount > 0 ? (
          <div className="flex items-center gap-2">
            <Checkbox
              id="apply-time-zone"
              checked={applyToAll}
              onCheckedChange={(checked) => {
                setApplyToAll(checked === true);
                setMessage(null);
              }}
            />
            <Label htmlFor="apply-time-zone" className="text-sm font-normal">
              Also use it for my {profile.wallpaperCount} saved{" "}
              {profile.wallpaperCount === 1 ? "wallpaper" : "wallpapers"}
            </Label>
          </div>
        ) : null}

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={!dirty || pending}>
            Save defaults
          </Button>
          {message ? <p className="text-xs text-muted-foreground">{message}</p> : null}
        </div>
      </form>
    </SettingsSection>
  );
}
