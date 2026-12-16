import type { CSSProperties, ReactNode } from "react";

import type { IphoneModel } from "@/types/devices/iphone";
import type { SharePayload } from "@/types/share/token";
import type { WallpaperFontStyle } from "@/types/wallpaper/font";

export type ShareKind = "birthday" | "github" | "countdown";

export type ShareStat = {
  kind: ShareKind;
  templateName: string;
  headline: string;
  detail: string;
  postText: string;
  alt: string;
};

export type ShareSheetStatus = "idle" | "image" | "link" | "imageFailed" | "linkFailed";

export type ShareRouteParams = {
  params: Promise<{ token: string }>;
};

export type ShareViewProps = {
  token: string;
  payload: SharePayload;
  stat: ShareStat;
  todayKey: string;
  timeZone: string;
};

export type ShareActionsProps = {
  token: string;
  todayKey: string;
  className?: string;
};

export type ShareSheetProps = {
  token: string;
  todayKey: string;
  label: string;
};

export type LiveLockScreenProps = {
  device: IphoneModel;
};

export type ShareFontWeight = 400 | 600 | 700;

export type ShareFontFile = {
  name: string;
  file: string;
  weight: ShareFontWeight;
  style: WallpaperFontStyle;
};

export type ShareFont = Omit<ShareFontFile, "file"> & {
  data: Buffer;
};

export type ShareCardLayout = {
  statSize: number;
  detailSize: number;
  phoneWidth: number;
  phoneHeight: number;
};

export type ShareStatStyle = CSSProperties & {
  "--stat-em": number;
};

export type ShareCardSource = {
  payload: SharePayload;
  stat: ShareStat;
};

export type ShareDeviceProps = {
  device: IphoneModel;
  label: string;
  className?: string;
  children: ReactNode;
};
