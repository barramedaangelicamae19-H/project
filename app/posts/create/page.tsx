import Link from "next/link";

export default function CreatePostPage() {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-950">Create Post</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add a new post with a title and content. The post will be saved as a draft.
        </p>
      </div>

      <form action="/api/posts/create" method="post" className="space-y-6">
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-700">
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div>
          <label htmlFor="content" className="mb-2 block text-sm font-medium text-slate-700">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            rows={10}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Add Post
          </button>
          <Link href="/" className="rounded-full border border-slate-300 px-6 py-3 text-sm text-slate-700 transition hover:bg-slate-100">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}
