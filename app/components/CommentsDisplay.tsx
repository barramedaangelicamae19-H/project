"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface Comment {
  id: string;
  content: string;
  published: boolean;
}

export default function CommentsDisplay({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchComments = useCallback(async () => {
    try {
      console.log(`Fetching comments for post: ${postId}`);
      const response = await fetch(`/api/comments/${postId}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' }
      });
      
      console.log(`Response status: ${response.status}`);
      
      const data = await response.json();
      console.log(`Fetched comments:`, data);
      
      if (data.comments && Array.isArray(data.comments)) {
        setComments(data.comments);
      } else {
        setComments([]);
      }
    } catch (error) {
      console.error("Error fetching comments:", error);
      setComments([]);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm("Are you sure you want to delete this comment?")) return;

    setDeletingId(commentId);
    try {
      const response = await fetch("/api/comments/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commentId }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        console.log("Comment deleted successfully");
        // Refresh comments immediately
        await fetchComments();
      } else {
        alert(data.error || "Failed to delete comment");
      }
    } catch (error) {
      console.error("Error deleting comment:", error);
      alert("Error deleting comment");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchComments();
    
    // Refresh every 1 second
    const interval = setInterval(() => {
      fetchComments();
    }, 1000);
    
    refreshIntervalRef.current = interval;

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [fetchComments]);

  return (
    <div className="mt-3 space-y-2">
      <div className="border-t border-slate-200 pt-3">
        {comments && comments.length > 0 ? (
          <>
            <p className="mb-3 text-sm font-bold text-slate-900">
              Comments ({comments.length})
            </p>
            <div className="space-y-2">
              {comments.map((comment, index) => (
                <div 
                  key={comment.id} 
                  className="flex items-start justify-between rounded-lg bg-white p-3 text-xs text-slate-700 border border-slate-200 shadow-sm gap-2"
                >
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900">#{index + 1}</span> {comment.content}
                  </div>
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    disabled={deletingId === comment.id}
                    className="shrink-0 rounded-full border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50 hover:border-red-300 disabled:opacity-50"
                  >
                    {deletingId === comment.id ? "..." : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-xs text-slate-500">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  );
}
