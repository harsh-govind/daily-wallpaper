import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { ContentPageProps } from "@/types/components/content";

export function ContentPage({ document }: ContentPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader className="mx-auto w-full max-w-6xl px-6 py-5" />
      <main id="main-content" className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-10 px-6 pt-10 pb-20">
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{document.title}</h1>
          <p className="text-muted-foreground">{document.description}</p>
          {document.updated ? <p className="text-xs text-muted-foreground">Updated {document.updated}</p> : null}
        </header>

        {document.sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2 className="text-lg font-medium">{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.steps ? (
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground">
                {section.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : null}
            {section.bullets ? (
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

      </main>
      <SiteFooter />
    </div>
  );
}
