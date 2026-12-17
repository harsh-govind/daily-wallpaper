import type { Metadata } from "next";
import { headers } from "next/headers";

import { LandingPage } from "@/components/landing/landing-page";
import { JsonLd } from "@/components/seo/json-ld";
import { ROUTES } from "@/constants/app/routes";
import { HOME_TITLE } from "@/constants/app/site";
import { LANDING_FAQ } from "@/constants/landing/content";
import { detectEnvironment } from "@/lib/landing/environment";
import { applicationJsonLd, faqJsonLd, websiteJsonLd } from "@/lib/seo/structured-data";
import { visitorToday } from "@/services/landing/visitor";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  alternates: { canonical: ROUTES.landing },
};

export default async function LandingRoute() {
  const [{ todayKey }, requestHeaders] = await Promise.all([visitorToday(), headers()]);

  return (
    <>
      <JsonLd data={[websiteJsonLd(), applicationJsonLd(), faqJsonLd(LANDING_FAQ)]} />
      <LandingPage
        todayKey={todayKey}
        environment={detectEnvironment(requestHeaders.get("user-agent"))}
      />
    </>
  );
}
