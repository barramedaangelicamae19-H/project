"use client";

import { useState } from "react";

export default function CommentButton({ postId }: { postId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!comment.trim()) {
      setError("Please write a comment");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/comments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, content: comment }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setComment("");
        setIsOpen(false);
        setError("");
        // Comments will auto-refresh in CommentsDisplay component
      } else {
        setError(data.error || "Failed to post comment");
      }
    } catch (error) {
      console.error("Error posting comment:", error);
      setError("Error posting comment");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
      >
        Comment
      </button>

      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50" 
          onClick={() => {
            setIsOpen(false);
            setComment("");
            setError("");
          }} 
        />
      )}
      {isOpen && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 rounded-lg border border-slate-200 bg-white p-4 shadow-xl z-50">
          <form onSubmit={handleSubmit} className="space-y-2">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isSubmitting || !comment.trim()}
                className="flex-1 rounded-lg bg-slate-950 px-2 py-1 text-xs font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
              >
                {isSubmitting ? "Posting..." : "Post"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setComment("");
                  setError("");
                }}
                className="flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
