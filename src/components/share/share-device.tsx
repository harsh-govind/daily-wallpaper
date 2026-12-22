import { deviceFrameStyle } from "@/lib/landing/hero";
import { cn } from "@/lib/utils";
import type { ShareDeviceProps } from "@/types/share/card";

export function ShareDevice({ device, label, className, children }: ShareDeviceProps) {
  const style = deviceFrameStyle(device);

  return (
    <div className={cn("@container w-full", className)} style={{ maxWidth: style.maxWidth }}>
      <div className="bg-black" style={style.frame}>
        <div
          role="img"
          aria-label={label}
          className="relative overflow-hidden bg-neutral-900 [container-type:inline-size]"
          style={style.screen}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
