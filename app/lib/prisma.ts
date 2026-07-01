import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const getPrisma = (): PrismaClient => {
  if (!globalThis.prismaGlobal) {
    globalThis.prismaGlobal = new PrismaClient({
      adapter: new PrismaMariaDb(process.env.DATABASE_URL),
    });
  }
  return globalThis.prismaGlobal;
};

declare global {
  var prismaGlobal: PrismaClient | undefined;
}

export default getPrisma;