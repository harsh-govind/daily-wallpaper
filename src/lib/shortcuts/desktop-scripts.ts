import { DESKTOP_PLATFORMS, DESKTOP_UPDATER } from "@/constants/shortcuts/desktop";
import { desktopInstallPath } from "@/lib/app/routes";
import type { DesktopCommands, DesktopPlatform } from "@/types/shortcuts/desktop";

const { macLabel, macFolder, windowsFolder, windowsTask, refreshHours, refreshMinute, refreshEveryHours } =
  DESKTOP_UPDATER;

export function isDesktopPlatform(value: string): value is DesktopPlatform {
  return (DESKTOP_PLATFORMS as readonly string[]).includes(value);
}

function quoted(value: string) {
  return `'${value.replaceAll("'", "")}'`;
}

function calendarIntervals() {
  return refreshHours
    .map(
      (hour) =>
        `    <dict><key>Hour</key><integer>${hour}</integer><key>Minute</key><integer>${refreshMinute}</integer></dict>`,
    )
    .join("\n");
}

export function macInstallScript(link: string) {
  return `#!/bin/bash
# Daily Wallpaper desktop updater for macOS.
# Downloads your desktop wallpaper every ${refreshEveryHours} hours and at login, then sets it on every display.
set -euo pipefail

LINK=${quoted(link)}
LABEL=${quoted(macLabel)}
DIR="$HOME/${macFolder}"
AGENTS="$HOME/Library/LaunchAgents"
AGENT="$AGENTS/$LABEL.plist"

mkdir -p "$DIR" "$AGENTS"
printf '%s' "$LINK" > "$DIR/link"

cat > "$DIR/set-wallpaper.js" <<'JS'
ObjC.import("AppKit");
function run(argv) {
  const url = $.NSURL.fileURLWithPath(argv[0]);
  const screens = $.NSScreen.screens;
  for (let i = 0; i < screens.count; i++) {
    $.NSWorkspace.sharedWorkspace.setDesktopImageURLForScreenOptionsError(url, screens.objectAtIndex(i), $({}), null);
  }
}
JS

cat > "$DIR/update.sh" <<'SH'
#!/bin/bash
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
FILE="$DIR/wallpaper-$(date +%Y%m%d-%H%M%S).png"
curl -fsSL --retry 3 --max-time 60 -o "$FILE.part" "$(cat "$DIR/link")"
mv "$FILE.part" "$FILE"
osascript -l JavaScript "$DIR/set-wallpaper.js" "$FILE"
find "$DIR" -name 'wallpaper-*.png' ! -path "$FILE" -delete
SH
chmod +x "$DIR/update.sh"

cat > "$AGENT" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array><string>/bin/bash</string><string>$DIR/update.sh</string></array>
  <key>RunAtLoad</key><true/>
  <key>StartCalendarInterval</key>
  <array>
${calendarIntervals()}
  </array>
  <key>StandardErrorPath</key><string>$DIR/update.log</string>
</dict>
</plist>
PLIST

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
"$DIR/update.sh"
launchctl bootstrap "gui/$(id -u)" "$AGENT"

echo "Daily Wallpaper is set up. Your desktop refreshes every ${refreshEveryHours} hours and when you log in."
`;
}

export function windowsInstallScript(link: string) {
  return `# Daily Wallpaper desktop updater for Windows.
# Downloads your desktop wallpaper every ${refreshEveryHours} hours and at sign-in, then sets it.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$Link = ${quoted(link)}
$TaskName = ${quoted(windowsTask)}
$Dir = Join-Path $env:LOCALAPPDATA ${quoted(windowsFolder)}
New-Item -ItemType Directory -Force -Path $Dir | Out-Null
Set-Content -Path (Join-Path $Dir 'link.txt') -Value $Link -NoNewline

$Update = @'
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$Dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$Link = (Get-Content (Join-Path $Dir 'link.txt') -Raw).Trim()
$File = Join-Path $Dir ('wallpaper-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.png')
Invoke-WebRequest -Uri $Link -OutFile $File -UseBasicParsing
Add-Type -TypeDefinition @"
using System.Runtime.InteropServices;
public static class DailyWallpaperNative {
  [DllImport("user32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
  public static extern bool SystemParametersInfo(int action, int param, string value, int flags);
}
"@
Set-ItemProperty -Path 'HKCU:\\Control Panel\\Desktop' -Name WallpaperStyle -Value '10'
Set-ItemProperty -Path 'HKCU:\\Control Panel\\Desktop' -Name TileWallpaper -Value '0'
[DailyWallpaperNative]::SystemParametersInfo(20, 0, $File, 3) | Out-Null
Get-ChildItem -Path $Dir -Filter 'wallpaper-*.png' | Where-Object { $_.FullName -ne $File } | Remove-Item -Force
'@
$UpdatePath = Join-Path $Dir 'update.ps1'
Set-Content -Path $UpdatePath -Value $Update

$Launcher = 'CreateObject("WScript.Shell").Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -File ""' + $UpdatePath + '""", 0, False'
$LauncherPath = Join-Path $Dir 'run.vbs'
Set-Content -Path $LauncherPath -Value $Launcher

$Action = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument ('"' + $LauncherPath + '"')
$Triggers = @(
  (New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME),
  (New-ScheduledTaskTrigger -Once -At (Get-Date).Date.AddMinutes(${refreshMinute}) -RepetitionInterval (New-TimeSpan -Hours ${refreshEveryHours}))
)
$Settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Triggers -Settings $Settings -Force | Out-Null

& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $UpdatePath
Write-Host "Daily Wallpaper is set up. Your desktop refreshes every ${refreshEveryHours} hours and when you sign in."
`;
}

export function desktopInstallScript(platform: DesktopPlatform, link: string) {
  return platform === "macos" ? macInstallScript(link) : windowsInstallScript(link);
}

export function desktopCommands(platform: DesktopPlatform, origin: string, key: string): DesktopCommands {
  const url = `${origin}${desktopInstallPath(key, platform)}`;

  return platform === "macos"
    ? {
        install: `curl -fsSL ${url} | bash`,
        uninstall: `launchctl bootout gui/$(id -u)/${macLabel}; rm -f ~/Library/LaunchAgents/${macLabel}.plist; rm -rf ~/${macFolder.replaceAll(" ", "\\ ")}`,
      }
    : {
        install: `irm ${url} | iex`,
        uninstall: `Unregister-ScheduledTask -TaskName '${windowsTask}' -Confirm:$false; Remove-Item -Recurse -Force "$env:LOCALAPPDATA\\${windowsFolder}"`,
      };
}

export function detectDesktopPlatform(userAgent: string): DesktopPlatform {
  return /Windows/i.test(userAgent) ? "windows" : "macos";
}
