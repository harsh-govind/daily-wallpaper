import { DESKTOP_UPDATER } from "@/constants/shortcuts/desktop";
import { SHORTCUT_NAME } from "@/constants/shortcuts/setup";
import type { ContentDocument } from "@/types/content/document";

export const SHORTCUT_GUIDE: ContentDocument = {
  title: "Set up daily updates",
  description:
    "Use a Shortcuts automation so your iPhone fetches a fresh wallpaper every day. It takes about two minutes, once.",
  sections: [
    {
      title: "Fastest: the setup wizard",
      steps: [
        "Save a wallpaper, then press Set up on iPhone in the editor, or Set up iPhone in My wallpapers.",
        "Make sure your lock screen is a Photo wallpaper.",
        "Press Use this wallpaper, then scan the code with your iPhone camera. The page it opens has every step. Only needed once per iPhone.",
        "Copy your link, tap Add Shortcut and paste the link when it asks. Then run the shortcut once and tap Allow.",
        "On iOS 27 or later the daily update is built into the shortcut: open it, tap the arrow next to the time, set 6:00 AM and turn on Automation.",
        `On iOS 26 or earlier, create the automation from the same page: Time of Day, 06:00, Daily, Run Immediately, Run Shortcut, ${SHORTCUT_NAME}.`,
        "On an iPhone 15 Pro or later with iOS 27, you can also pick Apple Intelligence on that page and paste a description that builds the shortcut for you.",
      ],
      paragraphs: [
        "Your personal link lives in Settings and stays the same. It always serves the wallpaper marked On your iPhone. To switch, press Use on iPhone on any wallpaper in My wallpapers. Nothing to reinstall, and the shortcut never needs the Files app.",
      ],
    },
    {
      title: "Or by hand: 1. Get your link",
      steps: [
        "To follow whatever you pick in My wallpapers, copy your personal link from Settings.",
        "To pin one wallpaper, open the menu next to it in My wallpapers and choose Copy image link.",
      ],
    },
    {
      title: "2. Create the automation",
      steps: [
        "These steps are for iOS 26 or earlier. On iOS 27 the Automation tab is gone, so use the setup page above.",
        "Open the Shortcuts app and go to the Automation tab.",
        "Tap New Automation, choose Time of Day, set it to 06:00, Daily, and pick Run Immediately.",
        "Tap New Blank Automation.",
        "Add the Get Contents of URL action and paste your link.",
        "Add the Set Wallpaper Photo action. Choose Lock Screen, then expand it and turn off Show Preview and Crop to Subject.",
        "Tap Done. Run it once by hand to check that it works.",
      ],
    },
    {
      title: "3. Keep it sharp",
      bullets: [
        "Pick your exact iPhone model in the editor so the image matches your screen pixel for pixel.",
        "In the wallpaper settings on your phone, turn off Perspective Zoom (Legibility on newer iOS) so nothing shifts.",
        "If you use widgets on the lock screen, tell the template where they sit so it keeps that area clear.",
      ],
    },
    {
      title: "Troubleshooting",
      bullets: [
        "Nothing changed: open My wallpapers and open Update history from the menu next to the wallpaper. If there is no update, the automation didn't run. On iOS 27, open the shortcut and check that Automation is on. On iOS 26 or earlier, make sure Run Immediately is on.",
        "Failed in Update history: open the wallpaper and fix any missing field, like a GitHub username, then save.",
        "Wrong day near midnight: set your time zone in Settings and apply it to your saved wallpapers.",
        `You replaced your iPhone link in Settings: delete the ${SHORTCUT_NAME} shortcut, add it again and paste the new link.`,
        "You replaced a wallpaper's own link: copy the new link and paste it into the Get Contents of URL action.",
        "Wrong wallpaper: open My wallpapers and press Use on iPhone on the one you want.",
      ],
    },
    {
      title: "On your Mac or PC",
      steps: [
        "In the editor, switch the preview to Computer, pick your display and choose where the content sits so it stays clear of your desktop icons.",
        "Save it, then press Set up on computer, or Set up computer in My wallpapers.",
        "Press Use on computer, pick macOS or Windows and copy the command.",
        "On a Mac, paste it into Terminal. On Windows, paste it into PowerShell (no administrator needed). Run it once.",
      ],
      paragraphs: [
        `The command installs a small updater that fetches your desktop link every ${DESKTOP_UPDATER.refreshEveryHours} hours and when you log in. Your iPhone and desktop each have their own pick, so Use on computer never changes your lock screen.`,
        "On macOS each Space keeps its own wallpaper, and the updater sets the one you are on. To remove the updater, open Set up on computer and copy the command under Stop updating this computer.",
      ],
    },
    {
      title: "Without automation",
      paragraphs: [
        "Press Download in the editor, then on your iPhone open Settings, Wallpaper, Add New Wallpaper, Photos and choose the image. You'll need to repeat this whenever you want a fresh one.",
      ],
    },
  ],
};
