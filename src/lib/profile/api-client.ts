import { API_ROUTES } from "@/constants/app/routes";
import { PROFILE_MESSAGES } from "@/constants/profile/profile";
import type { ProfileResponse, ProfileUpdate, UserProfile } from "@/types/profile/profile";

export async function updateProfile(update: ProfileUpdate): Promise<UserProfile> {
  const response = await fetch(API_ROUTES.profile, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(update),
  });
  const payload: ProfileResponse | null = await response.json().catch(() => null);

  if (!response.ok || !payload?.profile) {
    throw new Error(payload?.error ?? PROFILE_MESSAGES.saveFailed);
  }

  return payload.profile;
}

export async function deleteAccount() {
  const response = await fetch(API_ROUTES.profile, { method: "DELETE" });

  if (!response.ok) {
    throw new Error(PROFILE_MESSAGES.deleteFailed);
  }
}
