import { GoogleGenerativeAI } from "@google/generative-ai";
import { PrismaClient } from "@prisma/client";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { summary, articleId } = await req.json();
  if (!summary || !articleId) return NextResponse.json({ error: "Missing data" }, { status: 400 });

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Based on this summary, generate up to 5 multiple-choice questions in Mongolian. Format as JSON: [{"question": "...", "options": ["A. ...", "B. ...", "C. ...", "D. ..."], "correct": "A"}] Summary: ${summary}`;
    const result = await model.generateContent(prompt);
    const quizText = result.response.text();
    const questions = JSON.parse(quizText);  // Assume clean JSON

    // Save to DB
    await prisma.quiz.create({
      data: { questions, articleId, userId },
    });

    return NextResponse.json({ questions });
  } catch (error) {
    return NextResponse.json({ error: "Gemini API error" }, { status: 500 });
  }
}