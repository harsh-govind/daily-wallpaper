import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/app/routes";
import { APP_TAGLINE } from "@/constants/app/site";
import {
  LANDING_FAQ,
  LANDING_FEATURES,
  LANDING_SHOWCASE,
  LANDING_SHOWCASE_TILT,
  LANDING_STEPS,
} from "@/constants/landing/content";
import { THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { templateImagePath, templatePath } from "@/lib/app/routes";
import { findTemplateDefinition } from "@/lib/templates/registry";
import { cn } from "@/lib/utils";

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader className="mx-auto w-full max-w-6xl px-6 py-5" />

      <main id="main-content" className="flex flex-1 flex-col">
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 pt-12 pb-20 text-center md:pt-20">
          <p className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
            {TEMPLATE_DEFINITIONS.length} templates · free and open source
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">{APP_TAGLINE}</h1>
          <p className="max-w-xl text-base text-pretty text-muted-foreground md:text-lg">
            Life calendars, year progress, GitHub streaks and moon phases for your iPhone lock screen, redrawn fresh
            every morning.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="h-11 px-5" asChild>
              <Link href={ROUTES.templates}>
                Browse templates
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="h-11 px-5" asChild>
              <a href="#how-it-works">How it works</a>
            </Button>
          </div>

          <div className="mt-10 flex w-full max-w-4xl items-start justify-center gap-3 md:gap-6">
            {LANDING_SHOWCASE.map((slug, index) => (
              <Link
                key={slug}
                href={templatePath(slug)}
                className={cn(
                  "relative aspect-[9/19.5] w-1/5 max-w-[170px] overflow-hidden rounded-[18px] border-4 border-neutral-800 bg-black shadow-2xl transition-transform hover:-translate-y-1 md:rounded-[26px] md:border-[6px]",
                  LANDING_SHOWCASE_TILT[index],
                  index % 4 === 0 && "max-sm:hidden",
                )}
              >
                <Image
                  src={templateImagePath(slug, new URLSearchParams(THUMBNAIL_QUERY))}
                  alt={`${findTemplateDefinition(slug)?.name ?? slug} wallpaper`}
                  fill
                  unoptimized
                  priority={index === 2}
                  sizes="170px"
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-8 border-t bg-muted/30">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">How it works</h2>
            <ol className="grid gap-6 md:grid-cols-3">
              {LANDING_STEPS.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
                  <span className="grid size-8 place-items-center rounded-full bg-foreground text-sm font-semibold text-background tabular-nums">
                    {index + 1}
                  </span>
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Built for a lock screen you look at 100 times a day</h2>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {LANDING_FEATURES.map((feature) => (
              <div key={feature.title} className="flex flex-col gap-2">
                <feature.icon className="size-5" />
                <h3 className="font-medium">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t bg-muted/30">
          <div className="mx-auto grid w-full max-w-3xl gap-8 px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Questions</h2>
            <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6">
              {LANDING_FAQ.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-6 py-24 text-center">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Make your lock screen useful</h2>
          <Button size="lg" className="h-11 px-5" asChild>
            <Link href={ROUTES.templates}>
              Start with a template
              <ArrowRight />
            </Link>
          </Button>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
