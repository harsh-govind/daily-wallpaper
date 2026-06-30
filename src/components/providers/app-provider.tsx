"use client";

import { AuthProvider } from "@/contexts/auth-context";
import type { AppProviderProps } from "@/types/components";

export function AppProvider({ children }: AppProviderProps) {
  return <AuthProvider>{children}</AuthProvider>;
}
