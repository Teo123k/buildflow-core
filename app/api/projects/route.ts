import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "data", "projects.json");

type Project = {
  id: string;
  name: string;
  createdAt: number;
  pmOutput: string;
  uxOutput: string;
  devOutput: string;
};

async function readProjects(): Promise<Project[]> {
  try {
    const file = await fs.readFile(DATA_PATH, "utf-8");
    return JSON.parse(file);
  } catch (err) {
    return [];
  }
}

async function writeProjects(projects: Project[]) {
  await fs.writeFile(DATA_PATH, JSON.stringify(projects, null, 2), "utf-8");
}

export async function GET() {
  const projects = await readProjects();
  return NextResponse.json({ projects });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const rawName = body?.name || "";

  const name = rawName.toString().trim();
  if (!name) {
    return NextResponse.json(
      { ok: false, error: "Project name is required" },
      { status: 400 }
    );
  }

  const projects = await readProjects();

  const id = crypto.randomUUID();

  const newProject: Project = {
    id,
    name,
    createdAt: Date.now(),
    pmOutput: "",
    uxOutput: "",
    devOutput: ""
  };

  projects.push(newProject);
  await writeProjects(projects);

  return NextResponse.json({ ok: true, project: newProject });
}

