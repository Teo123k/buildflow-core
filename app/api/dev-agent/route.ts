import { NextResponse } from "next/server";
import OpenAI from "openai";
import { decideAgent, getAgentPrompt } from "../agents/router";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { message = "", role, projectId } = body;

    console.log("🧠 Incoming message:", message);

    // Decide which agent should respond
    const agent = role || decideAgent(message);
    const systemPrompt = getAgentPrompt(agent);

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
    });

    const reply = completion.choices[0]?.message?.content || "No response.";

    return NextResponse.json({ reply, agent });
  } catch (err) {
    console.error("💥 DEV-AGENT ERROR:", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

