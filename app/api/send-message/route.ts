import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, projectId } = await req.json();

    if (!message) {
      return NextResponse.json(
        { reply: "No message sent to server." },
        { status: 400 }
      );
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_URL || "http://localhost:3000";

    // 🔥 Dev-Agent expects: { messages: [ { role, content } ] }
    const devAgentPayload = {
      messages: [
        {
          role: "user",
          content: message,
        },
      ],
      projectId: projectId || "unknown",
    };

    const res = await fetch(`${baseUrl}/api/dev-agent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(devAgentPayload),
    });

    const data = await res.json();

    return NextResponse.json({
      reply: data.reply ?? "",
      pmOutput: data.pmOutput ?? "",
      uxOutput: data.uxOutput ?? "",
      devOutput: data.devOutput ?? "",
    });
  } catch (err: any) {
    console.error("SEND-MESSAGE ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Unknown error" },
      { status: 500 }
    );
  }
}

