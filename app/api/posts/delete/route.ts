import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function POST(request: Request) {
  const formData = await request.formData();
  const id = formData.get("id");

  if (typeof id !== "string" || id.trim().length === 0) {
    return NextResponse.json({ error: "Post id is required." }, { status: 400 });
  }

  await prisma.post.delete({
    where: { id },
  });

  const redirectUrl = new URL(request.headers.get("referer") ?? "/", request.url);
  return NextResponse.redirect(redirectUrl);
}
