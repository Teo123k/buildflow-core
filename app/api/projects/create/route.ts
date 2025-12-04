import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

const projects = {};

export async function POST(req) {
  const { name } = await req.json();
  const id = randomUUID();

  projects[id] = {
    id,
    name,
    createdAt: Date.now(),
  };

  return NextResponse.json({ projectId: id });
}

