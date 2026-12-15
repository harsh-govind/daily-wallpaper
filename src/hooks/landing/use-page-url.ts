"use client";

import { useSyncExternalStore } from "react";

function subscribeToNothing() {
  return () => {};
}

function readPageUrl() {
  return window.location.href;
}

function readServerPageUrl() {
  return "";
}

export function usePageUrl() {
  return useSyncExternalStore(subscribeToNothing, readPageUrl, readServerPageUrl);
}
