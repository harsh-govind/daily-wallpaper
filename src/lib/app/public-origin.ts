import { headers } from "next/headers";

import { LOCAL_HOSTNAMES } from "@/constants/shortcuts/setup";
import { lanAddress } from "@/lib/app/lan-address";
import { siteUrl } from "@/lib/app/site-url";

function isLocalHostname(hostname: string) {
  return (LOCAL_HOSTNAMES as readonly string[]).includes(hostname);
}

export async function publicOrigin() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (!host) {
    return siteUrl().origin;
  }

  const protocol = requestHeaders.get("x-forwarded-proto") ?? siteUrl().protocol.replace(":", "");
  const origin = new URL(`${protocol}://${host}`);
  const lan = process.env.NODE_ENV === "development" && isLocalHostname(origin.hostname) ? lanAddress() : null;

  if (lan) {
    origin.hostname = lan;
  }

  return origin.origin;
}
