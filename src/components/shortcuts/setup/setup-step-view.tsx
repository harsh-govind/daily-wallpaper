import { SETUP_WIZARD } from "@/constants/shortcuts/setup";
import type { SetupStepViewProps } from "@/types/components/shortcuts";

export function SetupStepView({ step, children }: SetupStepViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1.5">
        {step.oneTime ? (
          <p className="text-xs font-semibold tracking-[0.12em] text-signal uppercase">{SETUP_WIZARD.oneTime}</p>
        ) : null}
        <h3 className="text-xl font-bold tracking-[-0.02em]">{step.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
      </div>
      {"bullets" in step ? (
        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:font-semibold marker:text-foreground">
          {step.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ol>
      ) : null}
      {children}
    </div>
  );
}
