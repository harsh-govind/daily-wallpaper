import { headers } from "next/headers";

import { LandingPage } from "@/components/landing/landing-page";
import { detectEnvironment } from "@/lib/landing/environment";
import { shortcutSetupConfig } from "@/lib/shortcuts/config";
import { visitorToday } from "@/services/landing/visitor";

export default async function LandingRoute() {
  const [{ todayKey, timeZone }, { installUrl }, requestHeaders] = await Promise.all([
    visitorToday(),
    shortcutSetupConfig(),
    headers(),
  ]);

  return (
    <LandingPage
      todayKey={todayKey}
      timeZone={timeZone}
      installUrl={installUrl}
      environment={detectEnvironment(requestHeaders.get("user-agent"))}
    />
  );
}
