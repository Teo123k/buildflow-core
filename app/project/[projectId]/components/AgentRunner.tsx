"use client";

import { useState } from "react";
import AgentOutput from "./AgentOutput";

type AgentRole = "pm" | "ux" | "dev";

export default function AgentRunner({ projectId }: { projectId: string }) {
  const [pmOutput, setPmOutput] = useState("");
  const [uxOutput, setUxOutput] = useState("");
  const [devOutput, setDevOutput] = useState("");
  const [loading, setLoading] = useState<AgentRole | null>(null);
  const [error, setError] = useState<string | null>(null);

  function buildPrompt(role: AgentRole): string {
    if (role === "pm") {
      return `
You are the Project Manager agent.

Project ID: ${projectId}

Please create a clear roadmap, task breakdown, and next 3 actions for this project.

Keywords for routing: roadmap, plan, tasks, sprint, milestone, project manager.
`;
    }

    if (role === "ux") {
      return `
You are the UX / UI agent.

Project ID: ${projectId}

Please describe the ideal user flow and UX structure for this project. 
Focus on clarity, usability, and step-by-step screens.

Keywords for routing: ux, design, user experience, flow, ui review.
`;
    }

    // dev
    return `
You are the Backend Dev agent.

Project ID: ${projectId}

Please analyse or propose the backend / API / Supabase / Vercel setup for this project.
Focus on Next.js API routes, Supabase usage, database schema, and deployment.

Keywords for routing: backend, api, server, vercel, supabase, database, route, endpoint, 500 error, 404 error.
`;
  }

  async function runAgent(role: AgentRole) {
    setLoading(role);
    setError(null);

    const userPrompt = buildPrompt(role);

    try {
      const res = await fetch("/api/dev-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: userPrompt,
            },
          ],
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }

      const data = await res.json();

      const text =
        typeof data === "string"
          ? data
          : data.reply ||
            data.output ||
            data.result ||
            JSON.stringify(data, null, 2);

      if (role === "pm") setPmOutput(text);
      if (role === "ux") setUxOutput(text);
      if (role === "dev") setDevOutput(text);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <button onClick={() => runAgent("pm")} disabled={loading !== null}>
          {loading === "pm" ? "Running PM Agent..." : "Run PM Agent"}
        </button>
        <button onClick={() => runAgent("ux")} disabled={loading !== null}>
          {loading === "ux" ? "Running UX Agent..." : "Run UX Agent"}
        </button>
        <button onClick={() => runAgent("dev")} disabled={loading !== null}>
          {loading === "dev" ? "Running Dev Agent..." : "Run Dev Agent"}
        </button>
      </div>

      {error && (
        <div style={{ color: "red", marginBottom: 20 }}>
          Error: {error}
        </div>
      )}

      <AgentOutput title="PM Agent Output" content={pmOutput} />
      <AgentOutput title="UX Agent Output" content={uxOutput} />
      <AgentOutput title="Dev Agent Output" content={devOutput} />
    </div>
  );
}

