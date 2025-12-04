import fs from "fs";
import path from "path";

const MEMORY_DIR = path.join(process.cwd(), "data", "memory");
const DEV_MEMORY_FILE = path.join(MEMORY_DIR, "dev.json");

export type MemoryEntryType = "patch" | "assistant_reply" | "user_request";

export interface MemoryEntry {
  type: MemoryEntryType;
  role: "user" | "assistant";
  summary: string;
  filePath?: string;
  patch?: string;
  status?: "pending" | "approved" | "rejected";
  timestamp: string;
}

function readDevMemory(): MemoryEntry[] {
  try {
    if (!fs.existsSync(DEV_MEMORY_FILE)) {
      return [];
    }

    const raw = fs.readFileSync(DEV_MEMORY_FILE, "utf8");
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      return parsed as MemoryEntry[];
    }

    return [];
  } catch {
    // If anything goes wrong, just return empty memory
    return [];
  }
}

export function appendDevMemoryEntry(entry: MemoryEntry) {
  try {
    if (!fs.existsSync(MEMORY_DIR)) {
      fs.mkdirSync(MEMORY_DIR, { recursive: true });
    }

    const current = readDevMemory();
    current.push(entry);

    // Keep only the latest 200 entries to avoid huge files
    const MAX_ENTRIES = 200;
    const trimmed =
      current.length > MAX_ENTRIES
        ? current.slice(current.length - MAX_ENTRIES)
        : current;

    fs.writeFileSync(
      DEV_MEMORY_FILE,
      JSON.stringify(trimmed, null, 2),
      "utf8"
    );
  } catch (err) {
    // Do not crash the agent if memory write fails
    console.error("Failed to write dev memory:", err);
  }
}

