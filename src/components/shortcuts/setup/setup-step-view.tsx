import type { SetupStepViewProps } from "@/types/components/shortcuts";

export function SetupStepView({ step, children }: SetupStepViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-semibold tracking-[-0.01em]">{step.title}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-pretty text-muted-foreground">{step.body}</p>
      </div>
      {"bullets" in step ? (
        <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed marker:font-semibold">
          {step.bullets.map((bullet) => (
            <li key={bullet} className="pl-1">
              {bullet}
            </li>
          ))}
        </ol>
      ) : null}
      {children}
    </div>
  );
}
