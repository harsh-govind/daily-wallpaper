"use client";

import dynamic from "next/dynamic";

export const Home = dynamic(
  () => import("@/components/home/wallpaper-generator").then((module) => module.WallpaperGenerator),
  { ssr: false },
);
