import { SHORTCUT_NAME } from "@/constants/shortcuts/setup";
import type { ContentDocument } from "@/types/content/document";

export const SHORTCUT_GUIDE: ContentDocument = {
  title: "Set up daily updates",
  description:
    "Use a Shortcuts automation so your iPhone fetches a fresh wallpaper every morning. It takes about two minutes, once.",
  sections: [
    {
      title: "Fastest: scan a QR code",
      steps: [
        "On your computer, press Set up on iPhone in the studio, or the QR button on a card in My wallpapers.",
        "Scan the first code with your iPhone camera and tap Add Shortcut. Only needed once per iPhone.",
        "Scan the second code. The shortcut remembers this wallpaper and sets it right away.",
        `Scan the third code to create the daily automation: Time of Day, Daily, Run Immediately, Run Shortcut, ${SHORTCUT_NAME}.`,
        "On your iPhone already? The same steps show as buttons instead of codes.",
      ],
      paragraphs: [
        "To switch wallpapers later, scan another code and tap Set wallpaper now. The automation keeps working with whichever one you set last.",
      ],
    },
    {
      title: "Or by hand: 1. Get your link",
      steps: [
        "Open a template, make it yours and press Copy URL. This saves the wallpaper and copies its permanent link.",
        "Already saved? Open My wallpapers and press Copy link on the card.",
      ],
    },
    {
      title: "2. Create the automation",
      steps: [
        "Open the Shortcuts app and go to the Automation tab.",
        "Tap New Automation, choose Time of Day, set it to 00:01 (or any time after midnight), Daily, and pick Run Immediately.",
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
        "You regenerated the link: copy the new link and paste it into the Get Contents of URL action.",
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
