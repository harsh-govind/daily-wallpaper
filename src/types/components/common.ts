import type { ReactNode } from "react";

export type WithChildren = {
  children: ReactNode;
};

export type AppProviderProps = WithChildren;

export type AuthProviderProps = WithChildren;

export type RootLayoutProps = Readonly<WithChildren>;

export type GoogleLoginButtonProps = {
  label?: string;
  returnHere?: boolean;
  size?: "sm" | "default" | "lg";
  variant?: "default" | "outline" | "ghost";
  className?: string;
};

export type SiteHeaderProps = {
  className?: string;
};

export type SiteFooterProps = {
  className?: string;
  children?: ReactNode;
};

export type StatusPageProps = {
  code: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export type SettingsSectionProps = WithChildren & {
  title: string;
  description: string;
  tone?: "default" | "danger";
};
