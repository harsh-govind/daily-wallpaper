import { PAGE_CONTAINER_CLASS, SECTION_TITLE_CLASS } from "@/constants/app/shell";
import { LANDING_FAQ } from "@/constants/landing/content";
import { FAQ_COPY } from "@/constants/landing/home";
import { cn } from "@/lib/utils";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="border-t border-border">
      <div className={cn(PAGE_CONTAINER_CLASS, "py-16 sm:py-20")}>
        <h2 id="faq-title" className={SECTION_TITLE_CLASS}>
          {FAQ_COPY.title}
        </h2>
        <dl className="mt-8 grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-2">
          {LANDING_FAQ.map((item) => (
            <div key={item.question}>
              <dt className="text-lg font-semibold tracking-[-0.01em]">{item.question}</dt>
              <dd className="mt-1.5 max-w-[60ch] leading-relaxed text-pretty text-muted-foreground">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
