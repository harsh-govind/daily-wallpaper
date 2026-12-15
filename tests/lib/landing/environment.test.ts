import { describe, expect, it } from "vitest";

import { ctaLabel, detectEnvironment, isInAppBrowser, isIos } from "@/lib/landing/environment";

const UA = {
  iosSafari:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
  iosChrome:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1",
  iosX: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Twitter for iPhone/10.70",
  iosInstagram:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 357.0.0.25.101 (iPhone16,1; iOS 18_1; en_US)",
  ipadDesktop:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
  macSafari:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
  androidChrome:
    "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
  androidX:
    "Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 TwitterAndroid",
  windowsChrome:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
};

describe("detectEnvironment", () => {
  it("recognises iOS Safari and other iOS browsers", () => {
    expect(detectEnvironment(UA.iosSafari)).toBe("ios-safari");
    expect(detectEnvironment(UA.iosChrome)).toBe("ios-browser");
    expect(detectEnvironment(UA.ipadDesktop, 5)).toBe("ios-safari");
  });

  it("recognises in-app webviews where Google sign-in is blocked", () => {
    expect(detectEnvironment(UA.iosX)).toBe("ios-in-app");
    expect(detectEnvironment(UA.iosInstagram)).toBe("ios-in-app");
    expect(detectEnvironment(UA.androidX)).toBe("android-in-app");
    expect(isInAppBrowser(detectEnvironment(UA.iosX))).toBe(true);
  });

  it("falls back to desktop and Android", () => {
    expect(detectEnvironment(UA.macSafari)).toBe("desktop");
    expect(detectEnvironment(UA.windowsChrome)).toBe("desktop");
    expect(detectEnvironment(UA.androidChrome)).toBe("android");
    expect(detectEnvironment(null)).toBe("desktop");
  });

  it("maps environments to CTA copy", () => {
    expect(ctaLabel("desktop")).toBe("Put this on my lock screen");
    expect(ctaLabel("ios-safari")).toBe("Add to this iPhone");
    expect(ctaLabel("ios-in-app")).toBe("Open in Safari to set this up");
    expect(isIos("ios-browser")).toBe(true);
    expect(isIos("android")).toBe(false);
  });
});
