import { ImageResponse } from "next/og";

import { BrandMark } from "@/components/brand/brand-mark";
import { APPLE_ICON_SIZE } from "@/constants/app/site";

export const size = APPLE_ICON_SIZE;

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<BrandMark size={APPLE_ICON_SIZE.width} />, APPLE_ICON_SIZE);
}
