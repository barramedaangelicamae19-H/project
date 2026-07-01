import { NextResponse } from "next/server";
import getPrisma from "../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const prisma = getPrisma();
    const { commentId } = await request.json();

    console.log(`Deleting comment: ${commentId}`);

    if (!commentId || typeof commentId !== "string") {
      return NextResponse.json({ error: "Comment ID is required" }, { status: 400 });
    }

    const deletedComment = await prisma.comment.delete({
      where: { id: commentId },
    });

    console.log(`Comment deleted successfully:`, deletedComment);

    return NextResponse.json({ success: true, comment: deletedComment });
  } catch (error) {
    console.error("Error deleting comment:", error);
    return NextResponse.json({ error: "Failed to delete comment", details: String(error) }, { status: 500 });
  }
}
