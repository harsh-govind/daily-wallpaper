import type { LucideIcon } from "lucide-react";

export type LandingStep = {
  title: string;
  body: string;
};

export type LandingFeature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export type LandingQuestion = {
  question: string;
  answer: string;
};
