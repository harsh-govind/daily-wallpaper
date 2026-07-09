import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";

import { AUTH_REDIRECTS } from "@/constants/routes";
import { authOptions } from "@/services/auth";
import type { WithChildren } from "@/types/components";

export default async function ProtectedLayout({ children }: WithChildren) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect(AUTH_REDIRECTS.unauthenticated);
  }

  return children;
}
