"use client";

import dynamic from "next/dynamic";

export const TemplateStudioLoader = dynamic(
  () => import("@/components/templates/studio/template-studio").then((module) => module.TemplateStudio),
  { ssr: false },
);
