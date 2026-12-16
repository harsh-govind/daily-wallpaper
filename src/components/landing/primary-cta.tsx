"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { SAFARI_SCHEME_PREFIX } from "@/constants/landing/environment";
import { SHEET_BUTTON_CLASSES } from "@/constants/landing/sheet";
import { useLandingEnvironment } from "@/hooks/landing/use-landing-environment";
import { ctaLabel, isInAppBrowser } from "@/lib/landing/environment";
import { cn } from "@/lib/utils";
import type { PrimaryCtaProps } from "@/types/landing/sheet";

export function PrimaryCta({ href, className, onCopied }: PrimaryCtaProps) {
  const environment = useLandingEnvironment();
  const classes = cn(SHEET_BUTTON_CLASSES.primary, className);
  const content = (
    <>
      {ctaLabel(environment)}
      <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2.5} />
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
