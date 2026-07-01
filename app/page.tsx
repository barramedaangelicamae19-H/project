import getPrisma from "./lib/prisma";
import CommentButton from "./components/CommentButton";
import CommentsDisplay from "./components/CommentsDisplay";

export const dynamic = "force-dynamic";

async function getPublishedPosts() {
  const prisma = getPrisma();
  return prisma.post.findMany({
    where: { published: true },
    orderBy: { title: "asc" },
  });
}

export default async function Home() {
  const posts = await getPublishedPosts();

  return (
    <section className="rounded-4xl border border-white/20 bg-white/90 p-8 shadow-xl shadow-purple-500/20 backdrop-blur-xl">
      <div className="mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Published Posts</h1>
          <p className="mt-2 text-sm text-slate-600">
            Browse all posts that are currently published.
          </p>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
          No published posts found.
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <article key={post.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-950">{post.title}</h2>
              <p className="mt-4 max-w-3xl whitespace-pre-line text-sm leading-7 text-slate-600">
                {post.content ?? "No content available."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <form action="/api/posts/delete" method="post" className="inline">
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    Delete
                  </button>
                </form>
                <CommentButton postId={post.id} />
              </div>
              <CommentsDisplay postId={post.id} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
