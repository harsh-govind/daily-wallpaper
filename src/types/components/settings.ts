import type { UserProfile } from "@/types/profile/profile";

export type SettingsProps = {
  profile: UserProfile;
};

export type ProfileSectionProps = {
  profile: UserProfile;
  onSaved: (profile: UserProfile) => void;
};
