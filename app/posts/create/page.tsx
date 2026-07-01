"use client";

import { useState } from "react";

export default function CreatePostPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [action, setAction] = useState<"draft" | "publish">("draft");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const endpoint = action === "draft" ? "/api/posts/create" : "/api/posts/create-and-publish";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        window.location.href = data.redirect || "/posts/drafts";
      } else {
        alert(data.error || "Error saving post");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error saving post");
      setIsLoading(false);
    }
  };

  return (
    <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-950">Create Post</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add a new post with a title and content. You can save it as a draft or publish it immediately.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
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
            onClick={() => setAction("draft")}
            disabled={isLoading}
            className="rounded-full bg-white border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50 disabled:opacity-50"
          >
            {isLoading ? "Saving..." : "Save Draft"}
          </button>
          <button
            type="submit"
            onClick={() => setAction("publish")}
            disabled={isLoading}
            className="rounded-full bg-white border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50 disabled:opacity-50"
          >
            {isLoading ? "Publishing..." : "Publish"}
          </button>
        </div>
      </form>
    </section>
  );
}
