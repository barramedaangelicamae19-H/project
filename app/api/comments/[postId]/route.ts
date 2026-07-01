import { NextResponse } from "next/server";
import getPrisma from "../../../lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ postId: string }> }
) {
  try {
    const resolvedParams = await params;
    const postId = resolvedParams.postId;

    console.log(`Fetching comments for postId: ${postId}`);

    if (!postId || typeof postId !== "string" || postId.length === 0) {
      console.error("Post ID missing or invalid");
      return NextResponse.json({ error: "Post ID is required", comments: [] }, { status: 200 });
    }

    const prisma = getPrisma();
    const comments = await prisma.comment.findMany({
      where: { postId },
      orderBy: { id: "asc" },
    });

    console.log(`Found ${comments.length} comments for post ${postId}`);

    return NextResponse.json({ 
      success: true, 
      comments: comments || [],
      count: comments?.length || 0
    });
  } catch (error) {
    console.error("Error fetching comments:", error);
    return NextResponse.json({ 
      success: false,
      error: "Failed to fetch comments", 
      details: String(error),
      comments: []
    }, { status: 200 });
  }
}
