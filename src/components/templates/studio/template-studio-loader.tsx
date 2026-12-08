"use client";

import dynamic from "next/dynamic";

import { StudioSkeleton } from "@/components/templates/studio/studio-skeleton";

export const TemplateStudioLoader = dynamic(
  () => import("@/components/templates/studio/template-studio").then((module) => module.TemplateStudio),
  { ssr: false, loading: StudioSkeleton },
);
