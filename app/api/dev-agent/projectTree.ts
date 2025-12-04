import fs from "fs";
import path from "path";

const IGNORED_FOLDERS = [
  "node_modules",
  ".next",
  ".git",
  "dist",
  "build",
  "public",
];

export function getProjectTree(dirPath: string, depth = 0): string {
  let tree = "";
  const items = fs.readdirSync(dirPath);

  for (const item of items) {
    if (IGNORED_FOLDERS.includes(item)) {
      continue; // skip large folders
    }

    const fullPath = path.join(dirPath, item);
    let stats;

    try {
      stats = fs.statSync(fullPath);
    } catch {
      continue;
    }

    tree += "  ".repeat(depth) + "- " + item + "\n";

    if (stats.isDirectory()) {
      tree += getProjectTree(fullPath, depth + 1);
    }
  }

  return tree;
}

