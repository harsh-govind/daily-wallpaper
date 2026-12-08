export type UserPreferences = {
  defaultModel: string | null;
  timeZone: string | null;
};

export type UserProfile = UserPreferences & {
  name: string | null;
  email: string | null;
  image: string | null;
  createdAt: string;
  wallpaperCount: number;
  fetchCount: number;
};

export type ProfileUpdate = {
  name?: string;
  defaultModel?: string | null;
  timeZone?: string | null;
  applyTimeZoneToAll?: boolean;
};

export type ProfileResponse = {
  profile?: UserProfile;
  error?: string;
};
