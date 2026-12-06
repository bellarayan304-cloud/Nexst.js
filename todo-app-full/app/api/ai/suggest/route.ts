import OpenAI from "openai";
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: "Add OPENAI_API_KEY to .env to enable AI suggestions." }, { status: 503 });
  }

  const body = await request.json();
  const goal = typeof body.goal === "string" ? body.goal.trim().slice(0, 1000) : "";
  if (!goal) return NextResponse.json({ error: "Describe your goal first." }, { status: 400 });

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Turn the user's goal into 3 concise, actionable task suggestions. Return only a numbered list." },
      { role: "user", content: goal },
    ],
  });
  return NextResponse.json({ suggestions: completion.choices[0]?.message?.content ?? "" });
}