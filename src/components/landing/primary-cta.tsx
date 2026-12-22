"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { SAFARI_SCHEME_PREFIX } from "@/constants/landing/environment";
import { HERO_COPY, HOME_LINKS } from "@/constants/landing/home";
import { useLandingDevice } from "@/hooks/landing/use-landing-device";
import { useLandingEnvironment } from "@/hooks/landing/use-landing-environment";
import { ctaLabel, isInAppBrowser } from "@/lib/landing/environment";
import { galleryHref } from "@/lib/templates/gallery";

export function PrimaryCta() {
  const environment = useLandingEnvironment();
  const { kind, defaultKind } = useLandingDevice();
  const href = galleryHref(HOME_LINKS.templates, { query: "", category: "all" }, { kind, defaultKind });
  const content = (
    <>
      {ctaLabel(environment)}
      <ArrowRight aria-hidden="true" />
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
      toast.success(HERO_COPY.linkCopied);
    } catch {
      window.location.assign(absolute);
    }
  }

  return isInAppBrowser(environment) ? (
    <Button size="lg" onClick={leaveInAppBrowser}>
      {content}
    </Button>
  ) : (
    <Button size="lg" asChild>
      <Link href={href}>{content}</Link>
    </Button>
  );
}
