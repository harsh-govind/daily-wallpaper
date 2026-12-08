import { getServerSession } from "next-auth/next";

import { authOptions } from "@/services/auth/options";

export async function getSessionUserId() {
  const session = await getServerSession(authOptions);
  return session?.user?.id ?? null;
}
