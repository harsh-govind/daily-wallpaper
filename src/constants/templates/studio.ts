export const TEMPLATE_STORAGE_PREFIX = "daily-wallpaper:template:";

export const PREVIEW_DEBOUNCE_MS = 450;

export const COPY_FEEDBACK_MS = 1800;

export const STUDIO_MESSAGES = {
  generationFailed: "Couldn't render this wallpaper. Try again.",
  unknown: "Something went wrong.",
  copyFailed: "Couldn't copy the link. Try again.",
} as const;

export const STUDIO_COLUMN_MIN_WIDTH = 320;

export const STUDIO_MAX_COLUMNS = 3;

export const STUDIO_SKELETON_TILES = [220, 180, 260, 200] as const;

export const STUDIO_COPY = {
  backToTemplates: "Templates",
  backToSaved: "My wallpapers",
  reset: "Reset",
  templateLabel: "Template",
  previewLabel: "Preview",
  showOverlay: "Show lock screen overlay",
  showDesktopOverlay: "Show menu bar and dock",
  rendering: "Rendering…",
  missing: (label: string) => `Fill in “${label}” to see your wallpaper`,
  presetsLabel: "Presets",
  presetsAria: "Style presets",
  datePlaceholder: "Pick a date",
  requiredMark: " *",
  sectionNumberDigits: 2,
} as const;

export const EXPORT_COPY = {
  heading: "Save and export",
  download: "Download",
  getUrl: "Get URL",
  copyUrl: "Copy URL",
  saving: "Saving…",
  copied: "Copied",
  setUpPhone: "Set up on iPhone",
  setUpDesktop: "Set up on desktop",
  helpTrigger: "How to update it automatically every day",
  helpSteps: [
    "Copy the URL above.",
    "In Shortcuts, create a Personal Automation: Time of Day, 06:00, Daily, Run Immediately.",
    "Add “Get Contents of URL” and paste the URL.",
    "Add “Set Wallpaper Photo”, choose Lock Screen, and turn off Show Preview and Crop to Subject.",
  ],
  manual:
    "Manual: save the image, then Settings → Wallpaper → Add New Wallpaper → Photos. Turn off Perspective Zoom so nothing shifts.",
  guideLink: "Full setup guide",
} as const;
