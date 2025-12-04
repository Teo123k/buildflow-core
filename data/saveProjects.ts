"use server";

import fs from "fs/promises";
import path from "path";

export async function saveProjects(projects: any[]) {
  const filePath = path.join(process.cwd(), "data/projects.json");
  const json = JSON.stringify(projects, null, 2);
  await fs.writeFile(filePath, json, "utf8");
}

