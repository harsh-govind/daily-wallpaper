import type { UserProfile } from "@/types/profile/profile";

export type SettingsProps = {
  profile: UserProfile;
  origin: string;
  deviceKey: string;
};

export type ProfileSectionProps = {
  profile: UserProfile;
  onSaved: (profile: UserProfile) => void;
};

export type DeviceLinkSectionProps = {
  origin: string;
  deviceKey: string;
};
