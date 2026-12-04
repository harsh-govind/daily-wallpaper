"use client";

import { Download, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";

import { PhonePreview } from "@/components/home/phone-preview/phone-preview";
import { DeviceSelect } from "@/components/home/wallpaper-form/device-select";
import { ThemePicker } from "@/components/home/wallpaper-form/theme-picker";
import { UsernameField } from "@/components/home/wallpaper-form/username-field";
import { WidgetPlacementPicker } from "@/components/home/wallpaper-form/widget-placement-picker";
import { Button } from "@/components/ui/button";
import { useGithubWallpaper } from "@/hooks/wallpaper/use-github-wallpaper";

export function WallpaperGenerator() {
  const wallpaper = useGithubWallpaper();
  const [showOverlay, setShowOverlay] = useState(true);
  const loading = wallpaper.status === "loading";

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
        <form onSubmit={wallpaper.generate} className="flex flex-col gap-7">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal">GitHub wallpaper</h1>
            <p className="text-sm text-muted-foreground">
              Your contributions this year as a dot grid, sized for your iPhone and kept clear
              of the clock, widgets and lock screen buttons.
            </p>
          </header>

          <UsernameField value={wallpaper.username} onChange={wallpaper.setUsername} />
          <DeviceSelect value={wallpaper.device.id} onChange={wallpaper.setModelId} />
          <ThemePicker value={wallpaper.themeId} onChange={wallpaper.setThemeId} />
          <WidgetPlacementPicker value={wallpaper.widgets} onChange={wallpaper.setWidgets} />

          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="lg" disabled={loading || !wallpaper.trimmedUsername}>
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Generate
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={wallpaper.download}
              disabled={!wallpaper.generated || loading}
            >
              <Download />
              Download PNG
            </Button>
          </div>

          {wallpaper.error ? <p className="text-sm text-destructive">{wallpaper.error}</p> : null}

          <p className="text-xs text-muted-foreground">
            On iPhone: Download → Save Image, then Settings → Wallpaper → Add New Wallpaper →
            Photos. Turn off Perspective Zoom so the grid stays put.
          </p>
        </form>

        <section className="flex flex-col items-center gap-3">
          <PhonePreview
            device={wallpaper.generated?.device ?? wallpaper.device}
            widgets={wallpaper.generated?.widgets ?? wallpaper.widgets}
            imageUrl={wallpaper.generated?.url ?? null}
            loading={loading}
            showOverlay={showOverlay}
          />
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={showOverlay}
              onChange={(event) => setShowOverlay(event.target.checked)}
            />
            Show lock screen overlay
          </label>
        </section>
      </div>
    </main>
  );
}
