import type { ReactNode } from "react";

import type { LandingEnvironment } from "@/types/landing/environment";

export type VisitorToday = {
  todayKey: string;
  timeZone: string;
};

export type LandingPageProps = VisitorToday & {
  installUrl: string;
  environment: LandingEnvironment;
};

export type LandingRootProps = {
  todayKey: string;
  environment?: LandingEnvironment;
  children: ReactNode;
};

export type TimeZoneSyncProps = {
  todayKey: string;
};

export type LandingEnvironmentProviderProps = {
  initial: LandingEnvironment | null;
  children: ReactNode;
};
