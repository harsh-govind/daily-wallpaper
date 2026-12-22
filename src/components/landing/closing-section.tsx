import { PrimaryCta } from "@/components/landing/primary-cta";
import { PAGE_CONTAINER_CLASS, SECTION_TITLE_CLASS } from "@/constants/app/shell";
import { CLOSING_COPY, HOME_LINKS } from "@/constants/landing/home";

export function ClosingSection() {
  return (
    <section className={PAGE_CONTAINER_CLASS}>
      <div className="mb-16 flex flex-col items-center rounded-3xl bg-muted px-6 py-14 text-center sm:mb-20 sm:py-16">
        <h2 className={SECTION_TITLE_CLASS}>{CLOSING_COPY.title}</h2>
        <p className="mt-3 mb-7 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">{CLOSING_COPY.body}</p>
        <PrimaryCta href={HOME_LINKS.templates} />
      </div>
    </section>
  );
}
