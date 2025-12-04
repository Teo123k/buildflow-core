import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { message, projectId, role = "dev" } = body;

    console.log("📨 FORWARDING MESSAGE:", message);

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/dev-agent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        role,
        projectId,
      }),
    });

    const data = await res.json();

    console.log("📦 DEV-AGENT RESPONSE:", data);

    return NextResponse.json(data);
  } catch (err) {
    console.log("💥 ERROR IN SEND-MESSAGE ROUTE:", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

