import { renderOgCard } from "@/components/brand/og-card";
import { APP_TAGLINE, OG_IMAGE_SIZE } from "@/constants/app/site";

export const size = OG_IMAGE_SIZE;

export const contentType = "image/png";

export const alt = APP_TAGLINE;

export default function OpenGraphImage() {
  return renderOgCard({
    title: APP_TAGLINE,
    subtitle: "Life calendars, year progress, GitHub streaks and more for your iPhone, Mac or PC.",
  });
}
