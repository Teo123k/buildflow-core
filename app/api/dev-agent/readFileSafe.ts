import fs from "fs";
import path from "path";

export function readFileSafe(relativePath: string): string {
  try {
    const fullPath = path.join(process.cwd(), relativePath);

    if (!fs.existsSync(fullPath)) {
      return "File not found: " + relativePath;
    }

    // Read file text
    let content = fs.readFileSync(fullPath, "utf8");

    // Hard token safety limit
    if (content.length > 20000) {
      content = content.slice(0, 20000) + "\n... [FILE CONTENT TRUNCATED]";
    }

    return content;
  } catch (err: any) {
    return "Error reading file: " + err.message;
  }
}

