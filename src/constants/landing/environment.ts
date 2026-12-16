import type { LandingEnvironment } from "@/types/landing/environment";

export const IOS_DEVICE_PATTERN = /iPhone|iPad|iPod/;

export const IPADOS_DESKTOP_PATTERN = /Macintosh/;

export const ANDROID_PATTERN = /Android/;

export const IN_APP_BROWSER_PATTERN =
  /Twitter|TwitterAndroid|FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|Line\/|MicroMessenger|Snapchat|Threads|Barcelona|GSA\/|; wv\)/;

export const IOS_THIRD_PARTY_BROWSER_PATTERN = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser/;

export const SAFARI_PATTERN = /Safari\//;

export const LANDING_CTA_COPY: Record<LandingEnvironment, string> = {
  "ios-safari": "Add to this iPhone",
  "ios-browser": "Add to this iPhone",
  "ios-in-app": "Open in Safari to set this up",
  android: "Make your wallpaper",
  "android-in-app": "Open in your browser to set this up",
  desktop: "Make your wallpaper",
};
export const SAFARI_SCHEME_PREFIX = "x-safari-";
