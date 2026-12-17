import Link from "next/link";

import { CONTENT_COPY, NUMERAL_CLASS } from "@/constants/app/shell";
import { cn } from "@/lib/utils";
import type { WithChildren } from "@/types/components/common";
import type { FaqItem } from "@/types/seo/content";

/** One numbered row in the Swiss sheet layout, matching the content pages. */
export function SeoRow({ index, title, children }: WithChildren & { index: number; title: string }) {
  return (
    <section className="grid grid-cols-1 gap-4 border-t-2 border-foreground pt-4 pb-14 md:grid-cols-12 md:gap-5">
      <div className="flex items-baseline gap-4 md:col-span-4 md:flex-col md:gap-5">
        <span aria-hidden="true" className={cn(NUMERAL_CLASS, "text-[56px] md:text-[88px]")}>
          {CONTENT_COPY.section(index)}
        </span>
        <h2 className="text-2xl leading-tight font-bold tracking-[-0.03em]">{title}</h2>
      </div>
      <div className="flex max-w-[44em] flex-col gap-4 text-[17px] leading-relaxed md:col-span-7 md:col-start-6">
        {children}
      </div>
    </section>
  );
}

export function SeoBullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li
          key={item}
          className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 border-t border-border py-3 text-muted-foreground first:border-foreground"
        >
          <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 bg-foreground" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SeoSteps({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-col">
      {items.map((item, index) => (
        <li key={item} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border py-3 first:border-foreground">
          <span className="text-sm font-bold tabular-nums">{CONTENT_COPY.section(index + 1)}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function SeoFaq({ items }: { items: FaqItem[] }) {
  return (
    <dl className="border-b border-foreground">
      {items.map((item) => (
        <div key={item.question} className="border-t border-foreground pt-[18px] pb-[22px]">
          <dt className="text-xl font-bold tracking-[-0.02em] text-balance">{item.question}</dt>
          <dd className="mt-2 max-w-[60ch] text-pretty text-muted-foreground">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SeoLinks({ items }: { items: { href: string; title: string; detail?: string }[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href} className="border-t border-foreground">
          <Link href={item.href} className="group flex flex-col gap-1 py-3">
            <span className="font-bold tracking-[-0.01em] group-hover:text-signal">{item.title}</span>
            {item.detail ? <span className="text-sm leading-snug text-muted-foreground">{item.detail}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
