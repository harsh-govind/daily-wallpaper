import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";

import { AUTH_REDIRECTS } from "@/constants/app/routes";
import { authOptions } from "@/services/auth/options";
import type { WithChildren } from "@/types/components/common";

export default async function ProtectedLayout({ children }: WithChildren) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  return children;
}
