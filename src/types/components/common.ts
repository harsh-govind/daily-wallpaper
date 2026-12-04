import type { ReactNode } from "react";

export type WithChildren = {
  children: ReactNode;
};

export type AppProviderProps = WithChildren;

export type AuthProviderProps = WithChildren;

export type RootLayoutProps = Readonly<WithChildren>;
