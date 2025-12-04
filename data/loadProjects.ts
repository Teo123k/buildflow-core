"use server";

import fs from "fs/promises";
import path from "path";

export async function loadProjects() {
  const filePath = path.join(process.cwd(), "data/projects.json");

  try {
    const text = await fs.readFile(filePath, "utf8");
    return JSON.parse(text);
  } catch {
    return [];
  }
}

