import { DesktopPreview } from "@/components/templates/preview/desktop-preview";
import { PhonePreview } from "@/components/templates/preview/phone-preview";
import { isDesktop, isIphone } from "@/lib/devices/screen";
import type { ScreenPreviewProps } from "@/types/components/templates";

export function ScreenPreview({ device, widgets, ...props }: ScreenPreviewProps) {
  if (isDesktop(device)) {
    return <DesktopPreview device={device} {...props} />;
  }

  return isIphone(device) ? <PhonePreview device={device} widgets={widgets} {...props} /> : null;
}
