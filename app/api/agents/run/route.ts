import { NextResponse } from "next/server";

// This will call your existing agent API
const OLD_AGENT_ENDPOINT = `${process.env.NEXT_PUBLIC_BASE_URL}/api/dev-agent`;

export async function POST(req) {
  const body = await req.json();

  const res = await fetch(OLD_AGENT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data);
}

