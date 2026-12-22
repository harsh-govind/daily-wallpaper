export const TEMPLATE_STORAGE_PREFIX = "daily-wallpaper:template:";

export const PREVIEW_DEBOUNCE_MS = 450;

export const COPY_FEEDBACK_MS = 1800;

export const STUDIO_MESSAGES = {
  generationFailed: "Couldn't render this wallpaper. Try again.",
  unknown: "Something went wrong.",
  copyFailed: "Couldn't copy the link. Try again.",
} as const;

/** Header, preview and panel. On phones the preview keeps a fixed height so it can stay pinned while editing. */
export const STUDIO_FRAME_CLASS = "flex flex-col [--stage-height:max(42svh,17rem)] lg:h-dvh";

export const STUDIO_SKELETON_FIELDS = [48, 64, 64, 64] as const;

export const STUDIO_TABS = [
  { id: "content", label: "Content" },
  { id: "style", label: "Style" },
  { id: "device", label: "Device" },
] as const;

export const STUDIO_COPY = {
  backToTemplates: "Templates",
  backToSaved: "My wallpapers",
  nameLabel: "Wallpaper name",
  reset: "Reset",
  resetAria: "Reset all settings",
  resetDone: "Settings reset",
  undo: "Undo",
  tabsLabel: "Settings",
  previewLabel: "Preview",
  showOverlay: "Show clock and buttons",
  showDesktopOverlay: "Show menu bar and dock",
  contentSize: "Content size",
  rendering: "Drawing your wallpaper…",
  missing: (label: string) => `Add “${label}” to see your wallpaper`,
  fieldMissing: "Fill this in to see your wallpaper.",
  presetsLabel: "Ready-made styles",
  presetsHint: "One tap sets the colors, background and shapes.",
  fineTune: "Fine-tune background and dots",
  phoneIntro: "Match your iPhone so nothing sits behind the clock or your widgets.",
  desktopIntro: "Match your display so the wallpaper stays sharp and clear of your icons.",
  datePlaceholder: "Pick a date",
  requiredMark: " (required)",
} as const;

export const STUDIO_ACTIONS_COPY = {
  signIn: "Sign in to save",
  signInNote: "Free, with your Google account. Your changes here are kept.",
  setUpPhone: "Set up on iPhone",
  setUpDesktop: "Set up on computer",
  save: "Save",
  saving: "Saving…",
  saved: "Saved",
  savedToast: "Wallpaper saved",
  unsavedNote: "Setting up saves your changes first.",
  savedNote: "Saved. Find it any time in My wallpapers.",
  more: "More options",
  download: "Download",
  downloadImage: "Download today’s image",
  copyLink: "Copy image link",
  linkCopied: "Image link copied",
  guide: "How daily updates work",
} as const;
