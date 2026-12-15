"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";

import { DeviceFrame } from "@/components/landing/device-frame";
import { HalftoneSwap } from "@/components/landing/halftone-swap";
import { IntentField } from "@/components/landing/intent-field";
import { PaletteDots } from "@/components/landing/palette-dots";
import { LiveLockScreen } from "@/components/landing/live-lock-screen";
import { PrimaryCta } from "@/components/landing/primary-cta";
import { RequestLine } from "@/components/landing/request-line";
import { ShareSheet } from "@/components/landing/share-sheet";
import { TodaySign } from "@/components/landing/today-sign";
import { DEFAULT_MODEL_ID } from "@/constants/devices/iphone";
import { LANDING_CSS_VARS } from "@/constants/landing/color";
import {
  HERO_BUTTON_CLASSES,
  HERO_COPY,
  HERO_IMAGE_SIZES,
  HERO_NEEDS,
  HERO_SAMPLE_INTENT,
  HERO_SHARE_LABELS,
  HERO_SUBMIT_KINDS,
  HERO_TEMPLATE_NAMES,
  LANDING_ROOT_SELECTOR,
  REQUEST_LINE,
} from "@/constants/landing/hero";
import { DEFAULT_PALETTE_ID, PALETTES } from "@/constants/wallpaper/palettes";
import { useClientToday } from "@/hooks/landing/use-client-today";
import { useDeviceGuess } from "@/hooks/landing/use-device-guess";
import { useLiveRender } from "@/hooks/landing/use-live-render";
import {
  heroIntentFrom,
  heroRenderUrl,
  intentFactValue,
  isSameIntent,
  paletteSignal,
  readableDeviceLabel,
  shareToken,
  signOverride,
  studioHref,
} from "@/lib/landing/hero";
import { parseIntent } from "@/lib/landing/parse-intent";
import type { HeroCtaProps, HeroFactsProps, HeroIntent, HeroStudioProps } from "@/types/landing/hero";
import type { PalettePreset } from "@/types/wallpaper/palette";

function HeroCta({ href, shareToken: token, shareLabel, todayKey }: HeroCtaProps) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex flex-col items-start gap-3">
      <PrimaryCta href={href} onCopied={() => setCopied(true)} />
      <p aria-live="polite" className="max-w-[46ch] text-[13px] leading-normal text-pretty text-lp-ink-2">
        {copied ? HERO_COPY.linkCopied : HERO_COPY.ctaNote}
      </p>
      {token ? <ShareSheet token={token} todayKey={todayKey} label={shareLabel} /> : null}
    </div>
  );
}

function HeroFacts({ intent, device, palette, onPalette, customizeHref }: HeroFactsProps) {
  const label = readableDeviceLabel(device.model.label);
  const value = intentFactValue(intent);
  const sized = device.guessed
    ? HERO_COPY.sized(label, device.model.ptWidth, device.model.ptHeight)
    : HERO_COPY.trueSize(label, device.model.ptWidth, device.model.ptHeight);

  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex flex-col gap-1.5">
        <p className="text-[15px] leading-snug font-medium text-lp-ink">{HERO_TEMPLATE_NAMES[intent.kind]}</p>
        <p className="font-mono text-xs leading-normal text-lp-ink-2">{HERO_NEEDS[intent.kind]}</p>
        <p className="font-mono text-xs leading-normal text-lp-ink-2">
          {intent.personal ? HERO_COPY.yours(value) : HERO_COPY.sample(value)}
        </p>
      </div>
      <p className="max-w-[32ch] text-[13px] leading-normal text-pretty text-lp-ink-2">{sized}</p>
      <PaletteDots palettes={PALETTES} value={palette} onChange={onPalette} />
      <Link href={customizeHref} className={HERO_BUTTON_CLASSES.secondary}>
        <span className={HERO_BUTTON_CLASSES.label}>{HERO_COPY.customize}</span>
      </Link>
    </div>
  );
}

export function HeroStudio({ todayKey, timeZone, templateCount, ribbon }: HeroStudioProps) {
  const titleId = useId();
  const hero = useRef<HTMLElement>(null);
  const today = useClientToday(todayKey, timeZone);
  const device = useDeviceGuess();
  const [text, setText] = useState("");
  const [active, setActive] = useState<HeroIntent>(HERO_SAMPLE_INTENT);
  const [palette, setPalette] = useState<PalettePreset | null>(null);
  const [attempt, setAttempt] = useState(0);

  const parsed = useMemo(() => parseIntent(text, today.todayKey, today.locale), [text, today.todayKey, today.locale]);
  const paletteId = palette?.id ?? null;
  const keepServerRender = !active.personal && paletteId === null && today.todayKey === todayKey;
  const model = keepServerRender ? DEFAULT_MODEL_ID : device.model.id;
  const renderDevice = keepServerRender ? device.fallback : device.model;
  const render = useLiveRender({
    url: heroRenderUrl({
      intent: active,
      model,
      palette: paletteId,
      timeZone: keepServerRender ? timeZone : today.timeZone,
    }),
    width: renderDevice.pxWidth,
    height: renderDevice.pxHeight,
    draft: active.personal && !HERO_SUBMIT_KINDS.includes(active.kind),
    attempt,
  });
  const pendingSubmit = parsed.kind === "github" && !isSameIntent(heroIntentFrom(parsed), active);
  const failed = render.status === "error";
  const studio = studioHref(active, device.model.id, paletteId);
  const share = failed ? null : shareToken(active, model, paletteId);

  function activate(value: string, submitted: boolean) {
    if (!value.trim()) {
      setActive(HERO_SAMPLE_INTENT);
      return;
    }

    const next = heroIntentFrom(parseIntent(value, today.todayKey, today.locale));

    if (!next || (!submitted && HERO_SUBMIT_KINDS.includes(next.kind))) {
      return;
    }

    if (isSameIntent(next, active)) {
      if (submitted && render.status === "error") {
        setAttempt((current) => current + 1);
      }

      return;
    }

    setActive(next);
  }

  function handleChange(value: string) {
    setText(value);
    activate(value, false);
  }

  function handleExample(value: string) {
    setText(value);
    activate(value, true);
  }

  function handlePalette(next: PalettePreset) {
    const root = hero.current?.closest<HTMLElement>(LANDING_ROOT_SELECTOR);
    const signal = paletteSignal(next);

    setPalette(next);

    if (signal) {
      root?.style.setProperty(LANDING_CSS_VARS.pick, signal);
    } else {
      root?.style.removeProperty(LANDING_CSS_VARS.pick);
    }
  }

  return (
    <section ref={hero} aria-labelledby={titleId} className="flex flex-col">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-12 lg:pt-6">
        <TodaySign todayKey={todayKey} timeZone={timeZone} override={failed ? null : signOverride(active, today.todayKey)} />
      </div>
      {ribbon}
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-6 gap-y-10 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-6 lg:px-12 lg:pt-4 lg:pb-24">
        <div className="flex min-w-0 flex-col items-start gap-6 md:col-start-1 md:row-start-1 lg:col-span-5 lg:gap-5">
          <h1
            id={titleId}
            className="max-w-[22ch] text-[26px] leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-lp-ink sm:text-[32px]"
          >
            {HERO_COPY.title}
          </h1>
          <p className="max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2">
            {HERO_COPY.body(templateCount)}
          </p>
          <div className="w-full max-w-[34rem]">
            <IntentField
              value={text}
              intent={parsed}
              pendingSubmit={pendingSubmit}
              error={failed ? render.error : null}
              onChange={handleChange}
              onSubmit={() => activate(text, true)}
              onExample={handleExample}
            />
          </div>
          <HeroCta
            href={studio}
            shareToken={share}
            shareLabel={HERO_SHARE_LABELS[active.kind]}
            todayKey={today.todayKey}
          />
        </div>
        <div className="flex min-w-0 justify-center md:col-start-2 md:row-span-2 md:row-start-1 md:items-start lg:col-span-4 lg:col-start-6 lg:row-span-1">
          <DeviceFrame
            device={renderDevice}
            label={HERO_COPY.phoneLabel(HERO_TEMPLATE_NAMES[active.kind], renderDevice.label)}
            busy={render.status === "loading"}
            className="w-[78vw] sm:w-full"
          >
            <HalftoneSwap src={render.src} sizes={HERO_IMAGE_SIZES} priority onLoad={render.onImageLoad} />
            <LiveLockScreen device={renderDevice} />
          </DeviceFrame>
        </div>
        <RequestLine
          method={REQUEST_LINE.method}
          url={render.url}
          status={render.status}
          httpStatus={render.httpStatus}
          width={render.width}
          height={render.height}
          ms={render.ms}
          error={render.error}
          className="min-w-0 justify-center md:col-span-2 md:row-start-3 lg:col-span-12 lg:row-start-2"
        />
        <div className="min-w-0 md:col-start-1 md:row-start-2 lg:col-span-3 lg:col-start-10 lg:row-start-1">
          <HeroFacts
            intent={active}
            device={device}
            palette={paletteId ?? DEFAULT_PALETTE_ID}
            onPalette={handlePalette}
            customizeHref={studio}
          />
        </div>
      </div>
    </section>
  );
}
