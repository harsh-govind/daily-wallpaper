import { PageShell } from "@/components/layout/page-shell";
import { CONTENT_COPY, LABEL_CLASS, NUMERAL_CLASS } from "@/constants/app/shell";
import { cn } from "@/lib/utils";
import type { ContentPageProps } from "@/types/components/content";

export function ContentPage({ document, children }: ContentPageProps) {
  return (
    <PageShell>
      <header className="grid grid-cols-1 gap-6 pt-14 pb-16 md:grid-cols-12 md:gap-5 md:pt-20 md:pb-24">
        <div className="md:col-span-8">
          <div className={cn(LABEL_CLASS, "flex flex-wrap gap-x-8 gap-y-1 border-t border-foreground pt-2 text-muted-foreground")}>
            <span>{CONTENT_COPY.sections(document.sections.length)}</span>
            {document.updated ? <span>{CONTENT_COPY.updated(document.updated)}</span> : null}
          </div>
          <h1 className="mt-8 text-[clamp(40px,5vw,72px)] leading-[0.95] font-extrabold tracking-[-0.05em] text-balance">
            {document.title}
          </h1>
        </div>
        <p className="text-lg leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9 md:self-end">
          {document.description}
        </p>
      </header>

      <div className="flex flex-col">
        {document.sections.map((section, index) => (
          <section
            key={section.title}
            className="grid grid-cols-1 gap-4 border-t-2 border-foreground pt-4 pb-14 md:grid-cols-12 md:gap-5"
          >
            <div className="flex items-baseline gap-4 md:col-span-4 md:flex-col md:gap-5">
              <span aria-hidden="true" className={cn(NUMERAL_CLASS, "text-[56px] md:text-[88px]")}>
                {CONTENT_COPY.section(index + 1)}
              </span>
              <h2 className="text-2xl leading-tight font-bold tracking-[-0.03em]">{section.title}</h2>
            </div>
            <div className="flex max-w-[44em] flex-col gap-4 text-[17px] leading-relaxed md:col-span-7 md:col-start-6">
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.steps ? (
                <ol className="flex flex-col">
                  {section.steps.map((step, stepIndex) => (
                    <li key={step} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border py-3 first:border-foreground">
                      <span className="text-sm font-bold tabular-nums">{CONTENT_COPY.section(stepIndex + 1)}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              ) : null}
              {section.bullets ? (
                <ul className="flex flex-col">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3 border-t border-border py-3 text-muted-foreground first:border-foreground">
                      <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 bg-foreground" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
        {children}
      </div>
    </PageShell>
  );
}
