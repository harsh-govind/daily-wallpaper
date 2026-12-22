import type { ScreenClass } from "@/types/devices/iphone";
import type { DesktopGroup, DesktopModel } from "@/types/devices/desktop";

const MENU_BAR_PT = { notch: 37, standard: 25 } as const;
const DOCK_PT = 72;

function display(
  id: string,
  label: string,
  group: DesktopGroup,
  px: [number, number],
  pt: [number, number],
  notch = false,
): DesktopModel {
  const screen: ScreenClass = {
    pxWidth: px[0],
    pxHeight: px[1],
    ptWidth: pt[0],
    ptHeight: pt[1],
    safeTop: notch ? MENU_BAR_PT.notch : MENU_BAR_PT.standard,
    safeBottom: DOCK_PT,
    cutout: notch ? "notch" : "none",
  };

  return { id, label, kind: "desktop", group, ...screen };
}

export const DESKTOP_MODELS: DesktopModel[] = [
  display("macbookair13", 'MacBook Air 13"', "MacBook", [2560, 1664], [1470, 956], true),
  display("macbookair15", 'MacBook Air 15"', "MacBook", [2880, 1864], [1710, 1107], true),
  display("macbookpro14", 'MacBook Pro 14"', "MacBook", [3024, 1964], [1512, 982], true),
  display("macbookpro16", 'MacBook Pro 16"', "MacBook", [3456, 2234], [1728, 1117], true),
  display("imac24", 'iMac 24"', "iMac and displays", [4480, 2520], [2240, 1260]),
  display("studiodisplay", "Studio Display (5K)", "iMac and displays", [5120, 2880], [2560, 1440]),
  display("prodisplayxdr", "Pro Display XDR (6K)", "iMac and displays", [6016, 3384], [3008, 1692]),
  display("hd1080", "1080p monitor (1920 × 1080)", "Monitors", [1920, 1080], [1920, 1080]),
  display("qhd1440", "1440p monitor (2560 × 1440)", "Monitors", [2560, 1440], [2560, 1440]),
  display("uhd4k", "4K monitor (3840 × 2160)", "Monitors", [3840, 2160], [1920, 1080]),
  display("ultrawide1440", "Ultrawide (3440 × 1440)", "Monitors", [3440, 1440], [3440, 1440]),
  display("laptop1200", "Laptop (1920 × 1200)", "Monitors", [1920, 1200], [1920, 1200]),
];

export const DEFAULT_DESKTOP_ID = "macbookair13";
