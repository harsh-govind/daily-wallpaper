"use client";

import {
  SessionProvider,
  signIn,
  signOut,
  useSession,
} from "next-auth/react";
import {
  createContext,
  useContext,
  useMemo,
} from "react";

import { AUTH_REDIRECTS } from "@/constants/routes";
import type { AuthContextValue } from "@/types/auth";
import type { AuthProviderProps } from "@/types/components";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider>
      <AuthContextProvider>{children}</AuthContextProvider>
    </SessionProvider>
  );
}

function AuthContextProvider({ children }: AuthProviderProps) {
  const { data: session, status, update } = useSession();

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      status,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading",
      signInWithGoogle: async () => {
        await signIn("google", { callbackUrl: AUTH_REDIRECTS.afterSignIn });
      },
      signOutUser: async () => {
        await signOut({ callbackUrl: AUTH_REDIRECTS.afterSignOut });
      },
      refreshSession: update,
    }),
    [session, status, update],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
