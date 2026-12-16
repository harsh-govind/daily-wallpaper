import { ExternalLink } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

import { Button } from "@/components/ui/button";
import { SETUP_QR, SETUP_WIZARD } from "@/constants/shortcuts/setup";
import type { SetupStepViewProps } from "@/types/components/shortcuts";

export function SetupStepView({ step, href }: SetupStepViewProps) {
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
      {href && "action" in step ? (
        <>
          <div className="hidden flex-col items-center gap-2 sm:flex">
            <div className="border border-foreground bg-white p-3">
              <QRCodeSVG value={href} size={SETUP_QR.size} level={SETUP_QR.level} marginSize={0} title={step.title} />
            </div>
            <p className="text-xs text-muted-foreground">{SETUP_WIZARD.scanHint}</p>
          </div>
          <Button asChild variant="signal" size="lg" className="sm:hidden">
            <a href={href}>
              <ExternalLink />
              {step.action}
            </a>
          </Button>
        </>
      ) : null}
    </div>
  );
}
