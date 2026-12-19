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
        "Save a wallpaper, then press Set up on iPhone in the studio, or the QR button on a card in My wallpapers.",
        "Make sure your lock screen is a Photo wallpaper.",
        `Scan the first code with your iPhone camera. The page it opens copies your personal link and opens Shortcuts. Tap Add Shortcut and paste the link when it asks. Only needed once per iPhone.`,
        "Press Use this wallpaper, then scan the next code to run the shortcut once and see it right away.",
        `Scan the last code to create the daily automation: Time of Day, 06:00, Daily, Run Immediately, Run Shortcut, ${SHORTCUT_NAME}.`,
        "On your iPhone already? The same steps show as buttons instead of codes.",
      ],
      paragraphs: [
        "Your personal link lives in Settings and stays the same. It always serves the wallpaper marked On your iPhone. To switch, press Use on my iPhone on any card in My wallpapers. Nothing to reinstall, and the shortcut never needs the Files app.",
      ],
    },
    {
      title: "Or by hand: 1. Get your link",
      steps: [
        "To follow whatever you pick in My wallpapers, copy your personal link from Settings.",
        "To pin one wallpaper, open it and press Copy URL, or press Copy link on its card in My wallpapers.",
      ],
    },
    {
      title: "2. Create the automation",
      steps: [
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
        "Pick your exact iPhone model in the studio so the image matches your screen pixel for pixel.",
        "In the wallpaper settings on your phone, turn off Perspective Zoom (Legibility on newer iOS) so nothing shifts.",
        "If you use widgets on the lock screen, tell the template where they sit so it keeps that area clear.",
      ],
    },
    {
      title: "Troubleshooting",
      bullets: [
        "Nothing changed: open My wallpapers and check the fetch log. If there is no fetch, the automation didn't run. Make sure Run Immediately is on.",
        "Error in the fetch log: open the wallpaper and fix any missing field, like a GitHub username, then save.",
        "Wrong day near midnight: set your time zone in Settings and apply it to your saved wallpapers.",
        `You regenerated your iPhone link in Settings: delete the ${SHORTCUT_NAME} shortcut, add it again and paste the new link.`,
        "You regenerated a wallpaper's own link: copy the new link and paste it into the Get Contents of URL action.",
        "Wrong wallpaper: open My wallpapers and press Use on my iPhone on the one you want.",
      ],
    },
    {
      title: "On your Mac or PC",
      steps: [
        "In the studio, set Screen to Desktop, pick your display and choose where the content sits so it stays clear of your desktop icons.",
        "Save it, then press Set up on desktop, or the monitor button on its card in My wallpapers.",
        "Press Use on my desktop, pick macOS or Windows and copy the command.",
        "On a Mac, paste it into Terminal. On Windows, paste it into PowerShell (no administrator needed). Run it once.",
      ],
      paragraphs: [
        `The command installs a small updater that fetches your desktop link every ${DESKTOP_UPDATER.refreshEveryHours} hours and when you log in. Your iPhone and desktop each have their own pick, so Use on my desktop never changes your lock screen.`,
        "On macOS each Space keeps its own wallpaper, and the updater sets the one you are on. To remove the updater, open Set up on desktop and copy the command under Remove the updater.",
      ],
    },
    {
      title: "Without automation",
      paragraphs: [
        "Press Download in the studio, then on your iPhone open Settings, Wallpaper, Add New Wallpaper, Photos and choose the image. You'll need to repeat this whenever you want a fresh one.",
      ],
    },
  ],
};
