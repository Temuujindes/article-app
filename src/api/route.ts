import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
// import { GeminiClient } from "gemini-sdk"; // жишээ

const prisma = new PrismaClient();

export const POST = async (req: NextRequest) => {
  const { title, content, userId } = await req.json();

  // Gemini AI summary
  const summary = await GeminiClient.summarize(content);

  const article = await prisma.article.create({
    data: { title, content, summary, userId },
  });

  return NextResponse.json(article);
};
