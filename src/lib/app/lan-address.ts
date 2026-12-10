import { networkInterfaces } from "node:os";

export function lanAddress() {
  const addresses = Object.values(networkInterfaces()).flat();
  return addresses.find((address) => address?.family === "IPv4" && !address.internal)?.address ?? null;
}
