import { headers } from "next/headers";

import { LandingPage } from "@/components/landing/landing-page";
import { detectEnvironment } from "@/lib/landing/environment";
import { visitorToday } from "@/services/landing/visitor";

export default async function LandingRoute() {
  const [{ todayKey }, requestHeaders] = await Promise.all([visitorToday(), headers()]);

  return (
    <LandingPage
      todayKey={todayKey}
      environment={detectEnvironment(requestHeaders.get("user-agent"))}
    />
  );
}
