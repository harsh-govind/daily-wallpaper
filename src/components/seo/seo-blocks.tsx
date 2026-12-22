import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { headingId } from "@/lib/seo/heading-id";
import type { WithChildren } from "@/types/components/common";
import type { FaqItem } from "@/types/seo/content";

/** One titled section of a reading page, linkable by its heading. */
export function SeoRow({ title, children }: WithChildren & { title: string }) {
  const id = headingId(title);

  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="scroll-mt-24 text-2xl leading-tight font-bold tracking-[-0.02em] text-balance">
        {title}
      </h2>
      <div className="mt-4 flex max-w-[68ch] flex-col gap-4 text-[17px] leading-relaxed text-pretty">{children}</div>
    </section>
  );
}

export function SeoBullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2.5 pl-5 marker:text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="pl-1.5">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function SeoSteps({ items }: { items: string[] }) {
  return (
    <ol role="list" className="flex flex-col gap-4">
      {items.map((item, index) => (
        <li key={item} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full bg-secondary text-sm font-semibold tabular-nums"
          >
            {index + 1}
          </span>
          <span className="pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function SeoFaq({ items }: { items: FaqItem[] }) {
  return (
    <dl className="flex flex-col gap-7">
      {items.map((item) => (
        <div key={item.question}>
          <dt className="text-lg font-semibold tracking-[-0.01em] text-balance">{item.question}</dt>
          <dd className="mt-1.5 text-muted-foreground">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SeoLinks({ items }: { items: { href: string; title: string; detail?: string }[] }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="flex items-center gap-4 px-4 py-3.5 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-5"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-base leading-snug font-semibold">{item.title}</span>
              {item.detail ? (
                <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{item.detail}</span>
              ) : null}
            </span>
            <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
