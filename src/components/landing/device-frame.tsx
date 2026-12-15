import { deviceFrameStyle } from "@/lib/landing/hero";
import { cn } from "@/lib/utils";
import type { DeviceFrameProps } from "@/types/landing/hero";

export function DeviceFrame({ device, label, busy = false, className, children }: DeviceFrameProps) {
  const style = deviceFrameStyle(device);

  return (
    <div className={cn("@container w-full", className)} style={{ maxWidth: style.maxWidth }}>
      <div
        className="border border-lp-frame-edge bg-lp-frame shadow-[0_1px_1px_rgb(0_0_0/0.18),0_2px_6px_-2px_rgb(0_0_0/0.22)] supports-[corner-shape:squircle]:[corner-shape:squircle]"
        style={style.frame}
      >
        <div
          role="img"
          aria-label={label}
          aria-busy={busy}
          className="relative overflow-hidden bg-lp-frame [container-type:inline-size] supports-[corner-shape:squircle]:[corner-shape:squircle]"
          style={style.screen}
        >
          {children}
          <div className="wallpaper-outline pointer-events-none absolute inset-0 rounded-[inherit] supports-[corner-shape:squircle]:[corner-shape:squircle]" />
        </div>
      </div>
    </div>
  );
}
