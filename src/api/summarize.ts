import { GoogleGenerativeAI } from "@google/generative-ai";
import { PrismaClient } from "@prisma/client";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { title, content } = await req.json();
  if (!title || !content) return NextResponse.json({ error: "Missing data" }, { status: 400 });

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Summarize this article in Mongolian, max 200 words: ${content}`;
    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    // Save to DB
    await prisma.article.create({
      data: { title, content, summary, userId },
    });

    return NextResponse.json({ summary });
  } catch (error) {
    return NextResponse.json({ error: "Gemini API error" }, { status: 500 });
  }
}