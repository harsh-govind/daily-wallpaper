import Image from "next/image";
import { Suspense } from "react";

import { ShippedCommits, ShippedCommitsPlaceholder } from "@/components/landing/shipped-commits";
import { AUTHOR } from "@/constants/app/project";
import { MAKER_AVATAR, MAKER_NOTE_COPY, SECTION_IDS } from "@/constants/landing/sections";

export function MakerNote() {
  const titleId = `${SECTION_IDS.maker}-title`;
  const linkClass =
    "text-lp-ink underline decoration-lp-line decoration-1 underline-offset-4 transition-colors duration-150 ease-lp-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:decoration-lp-ink";

  return (
    <section id={SECTION_IDS.maker} aria-labelledby={titleId} className="scroll-mt-6">
      <div className="mx-auto grid w-full max-w-[1440px] gap-x-8 gap-y-12 px-4 py-24 sm:px-6 md:py-32 lg:px-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <a
            href={AUTHOR.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lp-focus"
          >
            <Image
              src={MAKER_AVATAR.url}
              alt=""
              width={MAKER_AVATAR.size}
              height={MAKER_AVATAR.size}
              unoptimized
              className="size-12 rounded-full bg-lp-surface wallpaper-outline"
            />
            <span className="text-[15px] font-medium text-lp-ink transition-colors duration-150 ease-lp-out pointer-fine:group-hover:text-lp-ink-2">
              {AUTHOR.name}
            </span>
          </a>
          <h2
            id={titleId}
            className="mt-8 max-w-[20ch] text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-lp-ink"
          >
            {MAKER_NOTE_COPY.title}
          </h2>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2">{MAKER_NOTE_COPY.body}</p>
          <p className="mt-5 text-[15px] leading-[1.55]">
            <a href={MAKER_NOTE_COPY.issuesUrl} target="_blank" rel="noreferrer" className={linkClass}>
              {MAKER_NOTE_COPY.openIssue}
            </a>
          </p>
        </div>
        <div className="min-w-0 lg:col-span-5 lg:col-start-8">
          <Suspense fallback={<ShippedCommitsPlaceholder />}>
            <ShippedCommits />
          </Suspense>
          <p className="mt-4 text-[15px] leading-[1.55]">
            <a href={MAKER_NOTE_COPY.commitsUrl} target="_blank" rel="noreferrer" className={linkClass}>
              {MAKER_NOTE_COPY.allCommits}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
