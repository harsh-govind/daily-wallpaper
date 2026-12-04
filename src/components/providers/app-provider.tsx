"use client";

import { AuthProvider } from "@/contexts/auth/auth-context";
import type { AppProviderProps } from "@/types/components/common";

export function AppProvider({ children }: AppProviderProps) {
  return <AuthProvider>{children}</AuthProvider>;
}
