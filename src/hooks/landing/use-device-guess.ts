"use client";

import { useSyncExternalStore } from "react";

import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import { findIphoneModel } from "@/lib/devices/iphone";
import { guessIphoneModel } from "@/lib/landing/hero";
import type { DeviceGuess } from "@/types/landing/hero";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function readGuess() {
  return guessIphoneModel(navigator.userAgent, screen.width, screen.height, window.devicePixelRatio)?.id ?? null;
}

function readServerGuess() {
  return null;
}

export function useDeviceGuess(): DeviceGuess {
  const guessedId = useSyncExternalStore(subscribe, readGuess, readServerGuess);
  const guessed = findIphoneModel(guessedId);
  const fallback = findIphoneModel(DEFAULT_MODEL_ID) ?? IPHONE_MODELS[0];

  return {
    model: guessed ?? fallback,
    fallback,
    guessed: guessed !== null,
  };
}
