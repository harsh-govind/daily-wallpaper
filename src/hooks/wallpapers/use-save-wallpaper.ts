"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { SAVE_MESSAGES } from "@/constants/wallpapers/saved";
import { wallpaperPath } from "@/lib/app/routes";
import { createWallpaper, updateWallpaper } from "@/lib/wallpapers/api-client";
import { savedOptionsFromQuery, savedOptionsKey } from "@/lib/wallpapers/options";
import type { SaveStatus, UseSaveWallpaperOptions } from "@/types/wallpapers/saved";

export function useSaveWallpaper({ slug, saved, query, timeZone, defaultName }: UseSaveWallpaperOptions) {
  const router = useRouter();
  const [name, setName] = useState(saved?.name ?? defaultName);
  const [savedName, setSavedName] = useState(saved?.name ?? null);
  const [savedKey, setSavedKey] = useState(saved ? savedOptionsKey(saved.options) : null);
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const options = savedOptionsFromQuery(query);
  const isDirty = !saved || savedKey !== savedOptionsKey(options) || savedName !== name.trim();

  async function save() {
    setStatus("saving");
    setError(null);

    try {
      if (saved) {
        const updated = await updateWallpaper(saved.id, { name, options, timeZone });
        setSavedKey(savedOptionsKey(updated.options));
        setSavedName(updated.name);
        setName(updated.name);
      } else {
        const created = await createWallpaper({ name, templateSlug: slug, options, timeZone });
        router.replace(wallpaperPath(created.id));
      }

      setStatus("idle");
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof Error ? caught.message : SAVE_MESSAGES.failed);
    }
  }

  return { name, setName, status, error, isDirty, isSaved: Boolean(saved), save };
}
