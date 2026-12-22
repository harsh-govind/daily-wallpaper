"use client";

import { useContext } from "react";

import { LandingDeviceContext } from "@/contexts/landing/landing-device-context";

export function useLandingDevice() {
  const value = useContext(LandingDeviceContext);

  if (!value) {
    throw new Error("useLandingDevice must be used inside LandingDeviceProvider.");
  }

  return value;
}
