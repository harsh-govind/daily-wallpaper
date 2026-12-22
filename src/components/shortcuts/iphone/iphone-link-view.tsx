"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageShell } from "@/components/layout/page-shell";
import { CopyBlock } from "@/components/shortcuts/iphone/copy-block";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { PAGE_TITLE_CLASS } from "@/constants/app/shell";
import {
  IOS_GENERATION_OPTIONS,
  IPHONE_LINK_COPY,
  PHONE_SETUP_STEPS,
  SETUP_METHOD_OPTIONS,
  SETUP_WIZARD,
  SHORTCUTS_URLS,
  describeShortcutPrompt,
} from "@/constants/shortcuts/setup";
import { shortcutOpenUrl, shortcutRunUrl } from "@/lib/shortcuts/links";
import type { IphoneLinkViewProps } from "@/types/components/shortcuts";
import type { IosGeneration, PhoneSetupActionKind, SetupMethod } from "@/types/shortcuts/setup";

export function IphoneLinkView({ link, installUrls, initialGeneration }: IphoneLinkViewProps) {
  const [generation, setGeneration] = useState<IosGeneration>(initialGeneration);
  const [method, setMethod] = useState<SetupMethod>("shortcut");
  const flow = generation === "earlier" ? "earlier" : method;
  const version = flow === "earlier" ? "v1" : "v2";
  const prompt = describeShortcutPrompt(link);
  const actions: Record<PhoneSetupActionKind, { href: string; copy?: string; copied?: string }> = {
    install: { href: installUrls[version], copy: link, copied: SETUP_WIZARD.linkCopied },
    run: { href: shortcutRunUrl(version) },
    open: { href: shortcutOpenUrl(version) },
    describe: { href: SHORTCUTS_URLS.create, copy: prompt, copied: SETUP_WIZARD.promptCopied },
    automate: { href: SHORTCUTS_URLS.createAutomation },
  };

  async function start(kind: PhoneSetupActionKind) {
    const { href, copy, copied } = actions[kind];

    if (copy) {
      try {
        await navigator.clipboard.writeText(copy);
        toast.success(copied);
      } catch {
        toast.error(IPHONE_LINK_COPY.copyFailed);
        return;
      }
    }

    window.location.assign(href);
  }

  return (
    <PageShell>
      <section className="mx-auto flex max-w-lg flex-col gap-8">
        <div>
          <h1 className={PAGE_TITLE_CLASS}>{IPHONE_LINK_COPY.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-pretty text-muted-foreground">{IPHONE_LINK_COPY.lead}</p>
        </div>
        <div className="flex flex-col gap-3">
          <Segmented
            value={generation}
            onValueChange={setGeneration}
            options={IOS_GENERATION_OPTIONS}
            label={IPHONE_LINK_COPY.systemLabel}
          />
          {generation === "current" ? (
            <Segmented
              value={method}
              onValueChange={setMethod}
              options={SETUP_METHOD_OPTIONS}
              label={IPHONE_LINK_COPY.methodLabel}
            />
          ) : null}
          <p className="text-sm text-muted-foreground">{IPHONE_LINK_COPY.systemHint}</p>
        </div>
        <ol role="list" className="flex flex-col gap-7">
          {PHONE_SETUP_STEPS[flow].map(({ title, body, action }, index) => (
            <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-full bg-secondary text-sm font-semibold tabular-nums"
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-3 pt-0.5">
                <div>
                  <h2 className="text-lg font-semibold tracking-[-0.01em]">{title}</h2>
                  <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">{body}</p>
                </div>
                {action ? (
                  <Button size="lg" className="h-auto min-h-11 whitespace-normal" onClick={() => start(action.kind)}>
                    <ExternalLink />
                    {action.label}
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        {flow === "describe" ? (
          <CopyBlock key="prompt" label={IPHONE_LINK_COPY.promptLabel} text={prompt} />
        ) : (
          <CopyBlock key="link" label={IPHONE_LINK_COPY.linkLabel} text={link} />
        )}
        {flow === "earlier" ? null : (
          <div>
            <h2 className="font-semibold">{IPHONE_LINK_COPY.existingTitle}</h2>
            <p className="mt-1 leading-relaxed text-pretty text-muted-foreground">{IPHONE_LINK_COPY.existing}</p>
          </div>
        )}
      </section>
    </PageShell>
  );
}
