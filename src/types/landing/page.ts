import type { ReactNode } from "react";

import type { LandingEnvironment } from "@/types/landing/environment";

export type VisitorToday = {
  todayKey: string;
  timeZone: string;
};

export type LandingPageProps = {
  todayKey: string;
  installUrl: string;
  environment: LandingEnvironment;
};

export type TimeZoneSyncProps = {
  todayKey: string;
};

export type LandingEnvironmentProviderProps = {
  initial: LandingEnvironment | null;
  children: ReactNode;
};
