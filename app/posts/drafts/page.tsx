import getPrisma from "../../lib/prisma";

export const dynamic = "force-dynamic";

async function getDraftPosts() {
  const prisma = getPrisma();
  return prisma.post.findMany({
    where: { published: false },
    orderBy: { title: "asc" },
  });
}

export default async function DraftsPage() {
  const drafts = await getDraftPosts();

  return (
    <section className="rounded-[2rem] border border-white/20 bg-white/90 p-8 shadow-xl shadow-purple-500/20 backdrop-blur-xl">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Drafts</h1>
          <p className="mt-2 text-sm text-slate-600">
            These posts are saved as drafts and not yet published.
          </p>
        </div>
      </div>

      {drafts.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
          No drafts found.
        </div>
      ) : (
        <div className="space-y-4">
          {drafts.map((post) => (
            <article key={post.id} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-950">{post.title}</h2>
              <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-7 text-slate-600">
                {post.content ?? "No content available."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <form action="/api/posts/publish" method="post" className="inline">
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Publish
                  </button>
                </form>
                <form action="/api/posts/delete" method="post" className="inline">
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
