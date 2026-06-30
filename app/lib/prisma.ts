import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

type PrismaPost = {
  id: string;
  title: string;
  content: string | null;
  published: boolean;
};

const createInMemoryPrisma = (): PrismaClient => {
  const posts: PrismaPost[] = [];

  return {
    post: {
      findMany: async (args: any = {}) => {
        const { where, orderBy } = args;
        let result = posts;
        if (where?.published !== undefined) {
          result = result.filter((post) => post.published === where.published);
        }
        if (orderBy?.title === "asc") {
          result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        }
        return result as any;
      },
      create: async ({ data }: { data: Partial<PrismaPost> }) => {
        const post: PrismaPost = {
          id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2),
          title: data.title as string,
          content: (data.content as string) ?? null,
          published: (data.published as boolean) ?? false,
        };
        posts.push(post);
        return post as any;
      },
      delete: async ({ where }: { where: { id: string } }) => {
        const index = posts.findIndex((post) => post.id === where.id);
        if (index === -1) throw new Error("Not found");
        const [deleted] = posts.splice(index, 1);
        return deleted as any;
      },
      update: async ({ where, data }: { where: { id: string }; data: Partial<PrismaPost> }) => {
        const post = posts.find((post) => post.id === where.id);
        if (!post) throw new Error("Not found");
        if (data.title !== undefined) post.title = data.title as string;
        if (data.content !== undefined) post.content = data.content as string | null;
        if (data.published !== undefined) post.published = data.published as boolean;
        return post as any;
      },
    },
  } as unknown as PrismaClient;
};

const getPrisma = (): PrismaClient => {
  if (process.env.DATABASE_URL) {
    if (!globalThis.prismaGlobal) {
      globalThis.prismaGlobal = new PrismaClient({
        adapter: new PrismaMariaDb(process.env.DATABASE_URL as string),
      });
    }
    return globalThis.prismaGlobal;
  }

  if (!globalThis.prismaMock) {
    globalThis.prismaMock = createInMemoryPrisma();
  }
  return globalThis.prismaMock;
};

declare global {
  var prismaGlobal: PrismaClient | undefined;
  var prismaMock: PrismaClient | undefined;
}

export default getPrisma;
 