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

export type PageShellProps = WithChildren & {
  className?: string;
  /** Skip the page container so sections can run edge to edge. */
  wide?: boolean;
  busy?: boolean;
};

export type ThemeToggleProps = {
  className?: string;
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

export type SettingsSectionProps = {
  children?: ReactNode;
  /** A single button shown beside the title. */
  action?: ReactNode;
  title: string;
  description: string;
  tone?: "default" | "danger";
};
