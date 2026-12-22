import { describe, expect, it } from "vitest";

import { DESKTOP_UPDATER } from "@/constants/shortcuts/desktop";
import {
  desktopCommands,
  desktopInstallScript,
  detectDesktopPlatform,
  isDesktopPlatform,
  macInstallScript,
  windowsInstallScript,
} from "@/lib/shortcuts/desktop-scripts";

const KEY = "352b6305-37cf-4eb5-bcbc-d34c93662267";
const LINK = `https://example.com/api/d/${KEY}/desktop`;

describe("desktop install scripts", () => {
  it("recognizes supported platforms only", () => {
    expect(isDesktopPlatform("macos")).toBe(true);
    expect(isDesktopPlatform("windows")).toBe(true);
    expect(isDesktopPlatform("linux")).toBe(false);
  });

  it("embeds the personal link once, single-quoted", () => {
    expect(macInstallScript(LINK)).toContain(`LINK='${LINK}'`);
    expect(windowsInstallScript(LINK)).toContain(`$Link = '${LINK}'`);
    expect(macInstallScript("https://x.test/'; rm -rf ~")).toContain("LINK='https://x.test/; rm -rf ~'");
  });

  it("schedules the macOS agent at login and on each refresh hour", () => {
    const script = macInstallScript(LINK);

    expect(script).toContain("<key>RunAtLoad</key><true/>");
    expect(script.match(/<key>Hour<\/key>/g)).toHaveLength(DESKTOP_UPDATER.refreshHours.length);
    expect(script).toContain(`launchctl bootstrap "gui/$(id -u)" "$AGENT"`);
    expect(script).not.toContain("System Events");
  });

  it("registers a hidden Windows task at sign-in and on repeat", () => {
    const script = windowsInstallScript(LINK);

    expect(script).toContain("-AtLogOn");
    expect(script).toContain(`-RepetitionInterval (New-TimeSpan -Hours ${DESKTOP_UPDATER.refreshEveryHours})`);
    expect(script).toContain("wscript.exe");
    expect(script).toContain("SystemParametersInfo(20, 0, $File, 3)");
    expect(script).toContain("HKCU:\\Control Panel\\Desktop");
  });

  it("picks the script for the platform", () => {
    expect(desktopInstallScript("macos", LINK)).toMatch(/^#!\/bin\/bash/);
    expect(desktopInstallScript("windows", LINK)).toContain("$ErrorActionPreference");
  });

  it("builds one-line install and uninstall commands", () => {
    const mac = desktopCommands("macos", "https://example.com", KEY);
    const windows = desktopCommands("windows", "https://example.com", KEY);

    expect(mac.install).toBe(`curl -fsSL https://example.com/api/d/${KEY}/desktop/install/macos | bash`);
    expect(mac.uninstall).toContain(`launchctl bootout gui/$(id -u)/${DESKTOP_UPDATER.macLabel}`);
    expect(mac.uninstall).toContain("Application\\ Support/Daily\\ Wallpaper");
    expect(windows.install).toBe(`irm https://example.com/api/d/${KEY}/desktop/install/windows | iex`);
    expect(windows.uninstall).toContain(`Unregister-ScheduledTask -TaskName '${DESKTOP_UPDATER.windowsTask}'`);
  });
});

describe("detectDesktopPlatform", () => {
  it("defaults to macOS and spots Windows", () => {
    expect(detectDesktopPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("windows");
    expect(detectDesktopPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)")).toBe("macos");
    expect(detectDesktopPlatform("Mozilla/5.0 (X11; Linux x86_64)")).toBe("macos");
  });
});
