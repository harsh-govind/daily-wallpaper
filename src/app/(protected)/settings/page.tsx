import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Settings } from "@/components/settings/settings";
import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { PAGE_TITLES } from "@/constants/app/site";
import { getSessionUserId } from "@/services/auth/session";
import { getUserProfile } from "@/services/profile/profile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: PAGE_TITLES.settings };

export default async function SettingsPage() {
  const userId = await getSessionUserId();
  const profile = userId ? await getUserProfile(userId) : null;

  if (!profile) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  return <Settings profile={profile} />;
}
