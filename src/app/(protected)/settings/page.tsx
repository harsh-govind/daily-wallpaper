import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Settings } from "@/components/settings/settings";
import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { PAGE_TITLES } from "@/constants/app/site";
import { getSessionUserId } from "@/services/auth/session";
import { publicOrigin } from "@/lib/app/public-origin";
import { getUserProfile } from "@/services/profile/profile";
import { findDeviceLink } from "@/services/shortcuts/device";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: PAGE_TITLES.settings };

export default async function SettingsPage() {
  const userId = await getSessionUserId();
  const [profile, device, origin] = userId
    ? await Promise.all([getUserProfile(userId), findDeviceLink(userId), publicOrigin()])
    : [null, null, null];

  if (!profile || !device || !origin) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  return <Settings profile={profile} origin={origin} deviceKey={device.key} />;
}
