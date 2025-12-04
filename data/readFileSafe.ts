// data/readFileSafe.ts

import fs from "fs";
import path from "path";

// READ FILE SAFELY
export function readFileSafe(filePath: string): string {
  try {
    return fs.readFileSync(path.resolve(process.cwd(), filePath), "utf8");
  } catch (err) {
    console.error("readFileSafe ERROR:", err);
    return "";
  }
}

// BUILD PROJECT TREE (FOLDER SCAN)
export function buildProjectTree(dirPath: string = process.cwd()) {
  const result: any = {};

  try {
    const files = fs.readdirSync(dirPath);

    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      const stats = fs.statSync(fullPath);

      if (stats.isDirectory()) {
        result[file] = buildProjectTree(fullPath);
      } else {
        result[file] = "file";
      }
    }
  } catch (err) {
    console.error("buildProjectTree ERROR:", err);
  }

  return result;
}

