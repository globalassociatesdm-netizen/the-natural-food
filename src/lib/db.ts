import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  __tnfPrisma?: PrismaClient;
};

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(url && url.startsWith("mysql://"));
}

export function getPrisma(): PrismaClient {
  if (!globalForPrisma.__tnfPrisma) {
    globalForPrisma.__tnfPrisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }
  return globalForPrisma.__tnfPrisma;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrisma();
    const value = Reflect.get(client, prop, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
