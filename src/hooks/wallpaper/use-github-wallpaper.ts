"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { API_ROUTES } from "@/constants/app/routes";
import { IPHONE_MODELS } from "@/constants/devices/iphone";
import { GITHUB_USERNAME_PATTERN } from "@/constants/templates/github/api";
import { GITHUB_WALLPAPER_ERRORS } from "@/constants/templates/github/errors";
import { saveFile } from "@/lib/browser/download";
import { findIphoneModel } from "@/lib/devices/iphone";
import { currentTimeZone } from "@/lib/utils/date";
import { readPreferences, savePreferences } from "@/lib/wallpaper/preferences";
import type {
  GeneratedWallpaper,
  GithubApiError,
  WallpaperGenerationStatus,
} from "@/types/templates/github/wallpaper";
import type { WidgetPlacement } from "@/types/wallpaper/layout";

export function useGithubWallpaper() {
  const [initial] = useState(readPreferences);
  const [username, setUsername] = useState(initial.username);
  const [modelId, setModelId] = useState(initial.modelId);
  const [themeId, setThemeId] = useState(initial.themeId);
  const [widgets, setWidgets] = useState<WidgetPlacement>(initial.widgets);
  const [status, setStatus] = useState<WallpaperGenerationStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<GeneratedWallpaper | null>(null);
  const requestId = useRef(0);

  useEffect(
    () => () => {
      if (generated) {
        URL.revokeObjectURL(generated.url);
      }
    },
    [generated],
  );

  const device = findIphoneModel(modelId) ?? IPHONE_MODELS[0];
  const trimmedUsername = username.trim().replace(/^@/, "");

  async function generate(event?: FormEvent) {
    event?.preventDefault();

    if (!GITHUB_USERNAME_PATTERN.test(trimmedUsername)) {
      setStatus("error");
      setError(GITHUB_WALLPAPER_ERRORS.enterValidUsername);
      return;
    }

    const id = ++requestId.current;
    const params = new URLSearchParams({
      username: trimmedUsername,
      model: device.id,
      theme: themeId,
      widgets,
      tz: currentTimeZone(),
    });

    setStatus("loading");
    setError(null);
    savePreferences({ username: trimmedUsername, modelId: device.id, themeId, widgets });

    try {
      const response = await fetch(`${API_ROUTES.githubWallpaperV1}?${params}`);

      if (!response.ok) {
        const body: GithubApiError | null = await response.json().catch(() => null);
        throw new Error(body?.error ?? GITHUB_WALLPAPER_ERRORS.generationFailed);
      }

      const blob = await response.blob();

      if (id !== requestId.current) {
        return;
      }

      setGenerated({
        url: URL.createObjectURL(blob),
        blob,
        fileName: `${trimmedUsername}-${device.id}.png`,
        device,
        widgets,
      });
      setStatus("idle");
    } catch (caught) {
      if (id !== requestId.current) {
        return;
      }

      setStatus("error");
      setError(caught instanceof Error ? caught.message : GITHUB_WALLPAPER_ERRORS.unknown);
    }
  }

  async function download() {
    if (generated) {
      await saveFile(generated.blob, generated.fileName);
    }
  }

  return {
    username,
    setUsername,
    trimmedUsername,
    device,
    setModelId,
    themeId,
    setThemeId,
    widgets,
    setWidgets,
    status,
    error,
    generated,
    generate,
    download,
  };
}
