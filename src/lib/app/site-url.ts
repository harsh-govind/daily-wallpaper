import { SITE_URL_FALLBACK } from "@/constants/app/site";

export function siteUrl() {
  return new URL(process.env.NEXTAUTH_URL || SITE_URL_FALLBACK);
}
