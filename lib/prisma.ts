import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma v7 requires a "driver adapter" — it no longer bundles its own
// database engine. Instead, it uses the standard Node.js pg driver under
// the hood via @prisma/adapter-pg. You pass the adapter when creating
// the PrismaClient, and it handles all the SQL communication.

function createPrismaClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  });
  return new PrismaClient({ adapter });
}

// Store the Prisma client on globalThis so it survives Next.js hot reloads.
// Without this, every file save in dev mode creates a new DB connection,
// eventually exhausting PostgreSQL's connection limit.
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
