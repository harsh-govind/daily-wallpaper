"use client";

import { Download, Loader2, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DEFAULT_MODEL_ID,
  IPHONE_MODELS,
  findIphoneModel,
  type IphoneModel,
} from "@/lib/wallpaper/devices";
import {
  WIDGET_PLACEMENTS,
  getLockScreenRegions,
  type Rect,
  type WidgetPlacement,
} from "@/lib/wallpaper/layout";
import { DEFAULT_THEME_ID, THEMES } from "@/lib/wallpaper/themes";

const USERNAME_PATTERN = /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i;
const STORAGE_KEY = "wallpaper-garden:github";

type Generated = {
  url: string;
  blob: Blob;
  fileName: string;
  device: IphoneModel;
  widgets: WidgetPlacement;
};

const MODELS_BY_YEAR = IPHONE_MODELS.reduce<Map<number, IphoneModel[]>>((groups, device) => {
  groups.set(device.year, [...(groups.get(device.year) ?? []), device]);
  return groups;
}, new Map());

export const Home = dynamic(() => Promise.resolve(WallpaperGenerator), { ssr: false });

function WallpaperGenerator() {
  const [initial] = useState(readInitialPreferences);
  const [username, setUsername] = useState(initial.username);
  const [modelId, setModelId] = useState(initial.modelId);
  const [themeId, setThemeId] = useState(initial.themeId);
  const [widgets, setWidgets] = useState<WidgetPlacement>(initial.widgets);
  const [showOverlay, setShowOverlay] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<Generated | null>(null);
  const requestId = useRef(0);

  useEffect(() => () => {
    if (generated) URL.revokeObjectURL(generated.url);
  }, [generated]);

  const device = findIphoneModel(modelId) ?? IPHONE_MODELS[0];
  const trimmed = username.trim().replace(/^@/, "");
  const usernameValid = USERNAME_PATTERN.test(trimmed);

  async function generate(event?: FormEvent) {
    event?.preventDefault();

    if (!usernameValid) {
      setStatus("error");
      setError("Enter a valid GitHub username.");
      return;
    }

    const id = ++requestId.current;
    const params = new URLSearchParams({
      username: trimmed,
      model: device.id,
      theme: themeId,
      widgets,
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });

    setStatus("loading");
    setError(null);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ username: trimmed, modelId: device.id, themeId, widgets }),
    );

    try {
      const response = await fetch(`/api/templates/github/v1?${params}`);

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? "Could not generate the wallpaper.");
      }

      const blob = await response.blob();

      if (id !== requestId.current) return;

      setGenerated({
        url: URL.createObjectURL(blob),
        blob,
        fileName: `${trimmed}-${device.id}.png`,
        device,
        widgets,
      });
      setStatus("idle");
    } catch (caught) {
      if (id !== requestId.current) return;
      setStatus("error");
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    }
  }

  async function download() {
    if (!generated) return;

    const file = new File([generated.blob], generated.fileName, { type: "image/png" });

    if (isTouchDevice() && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (caught) {
        if (caught instanceof DOMException && caught.name === "AbortError") return;
      }
    }

    const link = document.createElement("a");
    link.href = generated.url;
    link.download = generated.fileName;
    link.click();
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[minmax(0,1fr)_340px] md:items-start">
        <form onSubmit={generate} className="flex flex-col gap-7">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal">GitHub wallpaper</h1>
            <p className="text-sm text-muted-foreground">
              Your contributions this year as a dot grid, sized for your iPhone and kept clear
              of the clock, widgets and lock screen buttons.
            </p>
          </header>

          <Field label="GitHub username" htmlFor="username">
            <div className="flex h-10 items-center rounded-lg border bg-background focus-within:ring-3 focus-within:ring-ring/50">
              <span className="pl-3 text-sm text-muted-foreground">github.com/</span>
              <input
                id="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="octocat"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                className="h-full min-w-0 flex-1 bg-transparent pr-3 text-sm outline-none"
              />
            </div>
          </Field>

          <Field label="iPhone model" htmlFor="model">
            <select
              id="model"
              value={device.id}
              onChange={(event) => setModelId(event.target.value)}
              className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {[...MODELS_BY_YEAR].map(([year, models]) => (
                <optgroup key={year} label={String(year)}>
                  {models.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.label} · {model.pxWidth}×{model.pxHeight}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>

          <Field label="Theme">
            <div className="flex flex-wrap gap-2">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setThemeId(theme.id)}
                  aria-pressed={theme.id === themeId}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors",
                    theme.id === themeId ? "border-foreground" : "hover:bg-muted",
                  )}
                >
                  <span className="flex gap-0.5">
                    {theme.levels.slice(1).map((color) => (
                      <span
                        key={color}
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </span>
                  {theme.label}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Lock screen widgets">
            <div className="grid grid-cols-3 gap-1 rounded-lg border p-1">
              {WIDGET_PLACEMENTS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setWidgets(option.id)}
                  aria-pressed={option.id === widgets}
                  className={cn(
                    "rounded-md px-2 py-1.5 text-xs transition-colors",
                    option.id === widgets ? "bg-foreground text-background" : "hover:bg-muted",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              The grid moves to stay clear of your widget row.
            </p>
          </Field>

          <div className="flex flex-wrap gap-3">
            <Button type="submit" size="lg" disabled={status === "loading" || !trimmed}>
              {status === "loading" ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Generate
            </Button>
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={download}
              disabled={!generated || status === "loading"}
            >
              <Download />
              Download PNG
            </Button>
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <p className="text-xs text-muted-foreground">
            On iPhone: Download → Save Image, then Settings → Wallpaper → Add New Wallpaper →
            Photos. Turn off Perspective Zoom so the grid stays put.
          </p>
        </form>

        <section className="flex flex-col items-center gap-3">
          <PhonePreview
            device={generated?.device ?? device}
            widgets={generated?.widgets ?? widgets}
            imageUrl={generated?.url ?? null}
            loading={status === "loading"}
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

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}

function PhonePreview({
  device,
  widgets,
  imageUrl,
  loading,
  showOverlay,
}: {
  device: IphoneModel;
  widgets: WidgetPlacement;
  imageUrl: string | null;
  loading: boolean;
  showOverlay: boolean;
}) {
  const regions = useMemo(() => getLockScreenRegions(device, widgets), [device, widgets]);
  const now = useClock();
  const { pxWidth: w, pxHeight: h } = device;
  const place = (rect: Rect) => ({
    left: `${(rect.x / w) * 100}%`,
    top: `${(rect.y / h) * 100}%`,
    width: `${(rect.width / w) * 100}%`,
    height: `${(rect.height / h) * 100}%`,
  });
  const pt = (value: number) => `${(value / device.ptWidth) * 100}cqw`;

  return (
    <div
      className="relative w-full max-w-[300px] overflow-hidden rounded-[13%/6%] border-[6px] border-neutral-800 bg-black shadow-2xl [container-type:inline-size]"
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      {imageUrl ? (
        <Image src={imageUrl} alt="Generated wallpaper" fill unoptimized sizes="300px" />
      ) : (
        <div className="absolute inset-0 grid place-items-center px-8 text-center text-xs text-neutral-500">
          Enter a username and hit Generate
        </div>
      )}

      {loading ? (
        <div className="absolute inset-0 grid place-items-center bg-black/50">
          <Loader2 className="size-6 animate-spin text-white" />
        </div>
      ) : null}

      {showOverlay ? (
        <div className="pointer-events-none absolute inset-0 font-sans text-white/85 [font-family:system-ui]">
          {device.cutout === "dynamicIsland" ? (
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
              style={{ top: pt(11), width: pt(124), height: pt(36) }}
            />
          ) : null}
          <div
            className="absolute flex items-center justify-center font-semibold"
            style={{ ...place(regions.date), fontSize: pt(19) }}
          >
            {now?.date}
          </div>
          <div
            className="absolute flex items-center justify-center font-bold leading-none tracking-tight"
            style={{ ...place(regions.clock), fontSize: pt(96) }}
          >
            {now?.time}
          </div>
          {regions.widgets ? (
            <div className="absolute flex gap-[4%]" style={place(regions.widgets)}>
              <div className="h-full flex-[2] rounded-[18%/40%] bg-white/15 backdrop-blur" />
              <div className="aspect-square h-full rounded-full bg-white/15 backdrop-blur" />
              <div className="aspect-square h-full rounded-full bg-white/15 backdrop-blur" />
            </div>
          ) : null}
          {[regions.flashlight, regions.camera].map((rect, index) => (
            <div
              key={index}
              className="absolute rounded-full bg-white/15 backdrop-blur"
              style={place(rect)}
            />
          ))}
          {device.safeBottom ? (
            <div
              className="absolute left-1/2 -translate-x-1/2 rounded-full bg-white/80"
              style={{ bottom: pt(8), width: pt(134), height: pt(5) }}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function useClock() {
  const [now, setNow] = useState<{ date: string; time: string } | null>(null);

  useEffect(() => {
    const tick = () => {
      const date = new Date();
      setNow({
        date: date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
        time: date
          .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
          .replace(/\s?[AP]M$/i, ""),
      });
    };
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

function readInitialPreferences() {
  const saved = readSaved();

  return {
    username: saved?.username ?? "",
    modelId:
      saved?.modelId && findIphoneModel(saved.modelId)
        ? saved.modelId
        : (detectIphoneModel()?.id ?? DEFAULT_MODEL_ID),
    themeId: saved?.themeId ?? DEFAULT_THEME_ID,
    widgets: saved?.widgets ?? ("top" as WidgetPlacement),
  };
}

function readSaved(): {
  username?: string;
  modelId?: string;
  themeId?: string;
  widgets?: WidgetPlacement;
} | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}

function detectIphoneModel(): IphoneModel | null {
  if (!/iPhone/.test(navigator.userAgent)) return null;

  const short = Math.min(screen.width, screen.height);
  const long = Math.max(screen.width, screen.height);
  const dpr = Math.round(window.devicePixelRatio);

  return (
    IPHONE_MODELS.find(
      (model) =>
        model.ptWidth === short &&
        model.ptHeight === long &&
        Math.round(model.pxWidth / model.ptWidth) === dpr,
    ) ?? null
  );
}

function isTouchDevice() {
  return navigator.maxTouchPoints > 0 && /iPhone|iPad|Android/.test(navigator.userAgent);
}
