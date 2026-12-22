import { BUILT_IN_AUTOMATION_IOS } from "@/constants/shortcuts/setup";
import type { IosGeneration } from "@/types/shortcuts/setup";

const SAFARI_VERSION_PATTERN = /Version\/(\d+)/;
const SYSTEM_VERSION_PATTERN = /iPhone OS (\d+)_/;
const FROZEN_SYSTEM_VERSION = 18;

export function detectIosGeneration(userAgent: string | null | undefined): IosGeneration {
  const agent = userAgent ?? "";
  const safari = Number(agent.match(SAFARI_VERSION_PATTERN)?.[1]);

  if (safari) {
    return safari >= BUILT_IN_AUTOMATION_IOS ? "current" : "earlier";
  }

  const system = Number(agent.match(SYSTEM_VERSION_PATTERN)?.[1]);
  return system && system < FROZEN_SYSTEM_VERSION ? "earlier" : "current";
}
