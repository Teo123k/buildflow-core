import { NextResponse } from "next/server";
import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { getProjectTree } from "./projectTree";
import { readFileSafe } from "./readFileSafe";
import {
  appendDevMemoryEntry,
  MemoryEntry,
} from "./memory";

import {
  decideAgent,
  getAgentSystemSuffix,
} from "../agents/router";

import { backendAgentPrompt } from "../agents/backend-agent";
import { frontendAgentPrompt } from "../agents/frontend-agent";
import { uxAgentPrompt } from "../agents/ux-agent";
import { marketingAgentPrompt } from "../agents/marketing-agent";
import { pmAgentPrompt } from "../agents/pm-agent";

// 🔑 OpenAI client (real API)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

// 🔧 Model config (per agent type, overridable via env)
const DEFAULT_MODEL =
  process.env.OPENAI_MODEL_DEFAULT || "gpt-4o-mini";

function getModelForAgent(agentKind: string): string {
  switch (agentKind) {
    case "pm":
      return (
        process.env.OPENAI_MODEL_PM ||
        DEFAULT_MODEL
      );
    case "ux":
      return (
        process.env.OPENAI_MODEL_UX ||
        DEFAULT_MODEL
      );
    case "backend":
    case "frontend":
    case "dev":
      return (
        process.env.OPENAI_MODEL_DEV ||
        DEFAULT_MODEL
      );
    case "marketing":
      return (
        process.env.OPENAI_MODEL_MARKETING ||
        DEFAULT_MODEL
      );
    default:
      return DEFAULT_MODEL;
  }
}

// 🔌 Single place to call the LLM (future-proof for other APIs)
async function callLLM({
  agentKind,
  messages,
}: {
  agentKind: string;
  messages: { role: "system" | "user" | "assistant"; content: string }[];
}): Promise<string> {
  const model = getModelForAgent(agentKind);

  // ⬇ if you later want another provider, you only change here
  const completion = await openai.chat.completions.create({
    model,
    temperature: 0.2,
    messages,
  });

  const reply =
    completion.choices?.[0]?.message?.content ||
    "";

  return reply;
}

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_TREE_CHARS = 20000; // prevent token explosion

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = body?.messages || [];

    if (!messages.length) {
      return NextResponse.json({
        reply: "No messages provided.",
      });
    }

    // Latest user message
    const userMessages = messages.filter((m) => m.role === "user");
    const latestUser = userMessages[userMessages.length - 1];
    const latestUserText = latestUser?.content || "";

    // Decide specialist agent (pm, ux, backend, frontend, marketing, dev)
    const agentKind = decideAgent(latestUserText);
    const agentSuffix = getAgentSystemSuffix(agentKind);

    // Load MAIN Dev Agent system prompt
    const basePromptPath = path.join(
      process.cwd(),
      "app/api/dev-agent/systemPrompt.txt"
    );
    const baseSystemPrompt = fs.readFileSync(basePromptPath, "utf8");

    // Load specialist prompt
    let specialistPrompt = "";
    if (agentKind === "backend") specialistPrompt = backendAgentPrompt();
    else if (agentKind === "frontend") specialistPrompt = frontendAgentPrompt();
    else if (agentKind === "ux") specialistPrompt = uxAgentPrompt();
    else if (agentKind === "marketing") specialistPrompt = marketingAgentPrompt();
    else if (agentKind === "pm") specialistPrompt = pmAgentPrompt();
    else specialistPrompt = ""; // generic dev mode

    // Build project tree (trimmed to avoid overload)
    let projectTree = getProjectTree(process.cwd());
    if (projectTree.length > MAX_TREE_CHARS) {
      projectTree =
        projectTree.slice(0, MAX_TREE_CHARS) +
        "\n... [PROJECT TREE TRUNCATED]";
    }

    // FILE READ mode (optional)
    let fileContentSection = "";
    const lowered = latestUserText.toLowerCase().trim();
    if (lowered.startsWith("read file:")) {
      const filePath = latestUserText.replace(/read file:/i, "").trim();
      const fileContent = readFileSafe(filePath);

      fileContentSection = `
[FILE REQUEST]
Path: ${filePath}

[FILE CONTENT]
${fileContent}
`;
    }

    // Final system prompt = main + specialist + tree + file content
    const systemMessage = `
${baseSystemPrompt}

${agentSuffix}

[SPECIALIST KNOWLEDGE]
${specialistPrompt}

[PROJECT TREE]
${projectTree}

${fileContentSection}
`;

    // OpenAI conversation history
    const openaiMessages = [
      { role: "system" as const, content: systemMessage },
      ...messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    // 🔥 Call LLM through our helper (model depends on agentKind)
    let reply = await callLLM({
      agentKind,
      messages: openaiMessages,
    });

    if (!reply.trim()) {
      reply = "Dev Agent could not produce a response.";
    }

    // For now we still ensure reply starts with [DEV] if no tag.
    // (Later we will remove this once your new UX model is fully wired.)
    if (!reply.trim().startsWith("[")) {
      reply = "[DEV]\n" + reply;
    }

    // SAVE MEMORY
    const timestamp = new Date().toISOString();

    let entryType: MemoryEntry["type"] = "assistant_reply";
    let patchBody: string | undefined;
    let filePathFromPatch: string | undefined;

    const patchMatch = reply.match(/```diff([\s\S]*?)```/);

    if (patchMatch) {
      entryType = "patch";
      patchBody = patchMatch[1].trim();

      // detect file path from diff header
      const fileMatch = patchBody.match(/--- a\/([^\n]+)/);
      if (fileMatch) {
        filePathFromPatch = fileMatch[1].trim();
      }
    }

    const summary =
      reply.length > 300 ? reply.slice(0, 300) + "..." : reply;

    appendDevMemoryEntry({
      type: entryType,
      role: "assistant",
      summary,
      filePath: filePathFromPatch,
      patch: patchBody,
      status: entryType === "patch" ? "pending" : undefined,
      timestamp,
    });

    return NextResponse.json({ reply });
  } catch (err: any) {
    console.error("Dev Agent error:", err);
    return NextResponse.json({
      reply:
        "Dev Agent crashed: " +
        (err?.message || "Unknown backend error."),
    });
  }
}

