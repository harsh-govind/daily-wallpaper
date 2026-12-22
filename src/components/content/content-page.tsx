import { PageShell } from "@/components/layout/page-shell";
import { SeoBullets, SeoRow, SeoSteps } from "@/components/seo/seo-blocks";
import { CONTENT_COPY, PAGE_TITLE_CLASS } from "@/constants/app/shell";
import { headingId } from "@/lib/seo/heading-id";
import type { ContentPageProps } from "@/types/components/content";

export function ContentPage({ document, children }: ContentPageProps) {
  return (
    <PageShell>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)] lg:gap-20">
        <article className="min-w-0">
          <header>
            <h1 className={PAGE_TITLE_CLASS}>{document.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{document.description}</p>
            {document.updated ? (
              <p className="mt-3 text-sm text-muted-foreground">{CONTENT_COPY.updated(document.updated)}</p>
            ) : null}
          </header>
          <div className="mt-12 flex flex-col gap-12">
            {document.sections.map((section) => (
              <SeoRow key={section.title} title={section.title}>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.steps ? <SeoSteps items={section.steps} /> : null}
                {section.bullets ? <SeoBullets items={section.bullets} /> : null}
              </SeoRow>
            ))}
            {children}
          </div>
        </article>
        <nav aria-label={CONTENT_COPY.contents} className="hidden lg:block">
          <div className="sticky top-24 text-sm">
            <p className="font-semibold">{CONTENT_COPY.contents}</p>
            <ul className="mt-3 flex flex-col border-l border-border">
              {document.sections.map((section) => (
                <li key={section.title}>
                  <a
                    href={`#${headingId(section.title)}`}
                    className="block py-1.5 pl-4 leading-snug text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </PageShell>
  );
}
