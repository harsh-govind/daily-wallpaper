import {
  ANDROID_PATTERN,
  IN_APP_BROWSER_PATTERN,
  IOS_DEVICE_PATTERN,
  IOS_THIRD_PARTY_BROWSER_PATTERN,
  IPADOS_DESKTOP_PATTERN,
  LANDING_CTA_COPY,
  SAFARI_PATTERN,
} from "@/constants/landing/environment";
import type { DeviceKind } from "@/types/devices/device";
import type { LandingEnvironment } from "@/types/landing/environment";

export function detectEnvironment(userAgent: string | null | undefined, maxTouchPoints = 0): LandingEnvironment {
  const agent = userAgent ?? "";
  const inApp = IN_APP_BROWSER_PATTERN.test(agent);
  const ios = IOS_DEVICE_PATTERN.test(agent) || (IPADOS_DESKTOP_PATTERN.test(agent) && maxTouchPoints > 1);

  if (ios) {
    if (inApp || !SAFARI_PATTERN.test(agent)) {
      return IOS_THIRD_PARTY_BROWSER_PATTERN.test(agent) ? "ios-browser" : "ios-in-app";
    }

    return IOS_THIRD_PARTY_BROWSER_PATTERN.test(agent) ? "ios-browser" : "ios-safari";
  }

  if (ANDROID_PATTERN.test(agent)) {
    return inApp ? "android-in-app" : "android";
  }

  return "desktop";
}

export function isInAppBrowser(environment: LandingEnvironment | null) {
  return environment === "ios-in-app" || environment === "android-in-app";
}

export function isIos(environment: LandingEnvironment) {
  return environment === "ios-safari" || environment === "ios-browser" || environment === "ios-in-app";
}

export function ctaLabel(environment: LandingEnvironment | null) {
  return LANDING_CTA_COPY[environment ?? "desktop"];
}

/** People on a computer see computer wallpapers first; everyone else sees phones. */
export function deviceKindForVisitor(environment: LandingEnvironment): DeviceKind {
  return environment === "desktop" ? "desktop" : "iphone";
}
