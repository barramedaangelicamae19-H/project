import { NextResponse } from "next/server";
import getPrisma from "../../../lib/prisma";

export async function POST(request: Request) {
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
      published: false,
    },
  });

  return NextResponse.redirect(new URL("/posts/drafts", request.url));
}
