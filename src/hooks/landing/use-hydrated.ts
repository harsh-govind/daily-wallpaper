"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function readClient() {
  return true;
}

function readServer() {
  return false;
}

export function useHydrated() {
  return useSyncExternalStore(subscribe, readClient, readServer);
}
