"use client";

import { useEffect, useState } from "react";
import AgentOutput from "./AgentOutput";

export function AgentSidebar({ projectId }: { projectId: string }) {
  const [project, setProject] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/projects", { cache: "no-store" });
      const data = await res.json();
      const match = data.projects.find((p: any) => p.id === projectId);
      setProject(match || null);
    }
    load();
  }, [projectId]);

  if (!project) {
    return (
      <div className="text-slate-400 text-sm p-4">
        Loading project details…
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4">

      <h2 className="text-lg font-semibold text-slate-200">
        BuildFlow Pipeline
      </h2>

      <AgentOutput
        title="1. PM Plan"
        description="Your project plan, scope, roadmap, and tasks"
        content={project.pmOutput || "Run PM Agent to generate the plan."}
      />

      <AgentOutput
        title="2. UX Layout"
        description="User flow, screen layout, structure, components"
        content={project.uxOutput || "Run UX Agent to generate the layout."}
      />

      <AgentOutput
        title="3. Dev Steps"
        description="Coding steps, file structure, instructions"
        content={project.devOutput || "Run Dev Agent to generate the dev steps."}
      />

    </div>
  );
}

export default AgentSidebar;

