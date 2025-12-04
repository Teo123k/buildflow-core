import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  // 🔥 Send message to Dev-Agent
  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/dev-agent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userMessage: message,
      projectId: "demo", // TODO: update to real projectId if needed
    }),
  });

  const data = await res.json();

  // Expected Dev-Agent response:
  // { reply: "...", pmOutput: "...", uxOutput: "...", devOutput: "..." }

  return NextResponse.json({
    reply: data.reply || "(no response)",
    pmOutput: data.pmOutput,
    uxOutput: data.uxOutput,
    devOutput: data.devOutput,
  });
}

