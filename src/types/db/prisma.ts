import type { PrismaAdapter } from "@auth/prisma-adapter";

import type { PrismaClient } from "../../../prisma/generated/client";

export type PrismaAdapterClient = Parameters<typeof PrismaAdapter>[0];

export type PrismaGlobal = typeof globalThis & {
  prisma?: PrismaClient;
};
