import { NextResponse } from "next/server";
import getPrisma from "../../../lib/prisma";

export async function POST(request: Request) {
  try {
    const prisma = getPrisma();
    const formData = await request.formData();
    const title = formData.get("title");
    const content = formData.get("content");

    if (typeof title !== "string" || title.trim().length === 0) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    await prisma.post.create({
      data: {
        title: title.trim(),
        content: typeof content === "string" ? content.trim() : "",
        published: true,
      },
    });

    return NextResponse.json({ success: true, redirect: "/posts/drafts" });
  } catch (error) {
    console.error("Error publishing post:", error);
    return NextResponse.json({ error: "Failed to publish post" }, { status: 500 });
  }
}
