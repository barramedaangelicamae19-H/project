import { NextResponse } from "next/server";
import getPrisma from "../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const prisma = getPrisma();
    const { postId, content } = await request.json();

    console.log(`Creating comment for postId: ${postId}, content: ${content}`);

    if (!postId || typeof postId !== "string") {
      console.error("Post ID missing or invalid");
      return NextResponse.json({ error: "Post ID is required" }, { status: 400 });
    }

    if (!content || typeof content !== "string" || content.trim().length === 0) {
      console.error("Content missing or empty");
      return NextResponse.json({ error: "Comment content is required" }, { status: 400 });
    }

    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        postId,
        published: true,
      },
    });

    console.log(`Comment created successfully:`, comment);

    return NextResponse.json({ success: true, comment });
  } catch (error) {
    console.error("Error creating comment:", error);
    return NextResponse.json({ error: "Failed to create comment", details: String(error) }, { status: 500 });
  }
}
