import { getServerSession } from "next-auth/next";

import { Dashboard } from "@/components/home/dashboard";
import { LandingPage } from "@/components/home/landing-page";
import { authOptions } from "@/services/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);

  return session?.user ? <Dashboard /> : <LandingPage />;
}
