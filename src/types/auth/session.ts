import type { Session } from "next-auth";

export type AuthStatus = "authenticated" | "loading" | "unauthenticated";

export type AuthUser = Session["user"];

export type AuthContextValue = {
  session: Session | null;
  user: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  isLoading: boolean;
  signInWithGoogle: (callbackUrl?: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshSession: () => Promise<Session | null>;
};
