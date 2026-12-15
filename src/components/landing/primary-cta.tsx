"use client";

import Link from "next/link";

import { HERO_BUTTON_CLASSES } from "@/constants/landing/hero";
import { SAFARI_SCHEME_PREFIX } from "@/constants/landing/sections";
import { useLandingEnvironment } from "@/hooks/landing/use-landing-environment";
import { ctaLabel, isInAppBrowser } from "@/lib/landing/environment";
import { cn } from "@/lib/utils";
import type { PrimaryCtaProps } from "@/types/landing/hero";

export function PrimaryCta({ href, className, onCopied }: PrimaryCtaProps) {
  const environment = useLandingEnvironment();
  const classes = cn(HERO_BUTTON_CLASSES.primary, className);
  const content = (
    <>
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-lp-signal" />
      <span className={HERO_BUTTON_CLASSES.label}>{ctaLabel(environment)}</span>
    </>
  );

  async function leaveInAppBrowser() {
    const absolute = new URL(href, window.location.href).href;

    if (environment === "ios-in-app") {
      window.location.href = `${SAFARI_SCHEME_PREFIX}${absolute}`;
      return;
    }

    try {
      await navigator.clipboard.writeText(absolute);
      onCopied?.();
    } catch {
      window.location.assign(absolute);
    }
  }

  if (isInAppBrowser(environment)) {
    return (
      <button type="button" onClick={leaveInAppBrowser} className={classes}>
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
