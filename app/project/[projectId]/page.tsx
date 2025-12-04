"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ChatBox from "./components/ChatBox";
import { AgentSidebar } from "./components/AgentSidebar";

export default function ProjectWorkspace() {
  const { projectId } = useParams();
  const [project, setProject] = useState<any>(null);

  // Load project data
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/projects", { cache: "no-store" });
      const data = await res.json();
      const match = data.projects.find((p: any) => p.id === projectId);
      setProject(match);
    }
    load();
  }, [projectId]);

  if (!project) {
    return (
      <div className="p-6 text-slate-200 text-sm">
        Loading your cute project… 🌼
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-6xl px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">

        {/* Page Header */}
        <header className="mb-4 sm:mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-slate-50">
              ✨ {project.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300/85 mt-0.5">
              Let's build this idea together — simple chat on the left,  
              PM → UX → DEV plans on the right.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[10px] sm:text-xs">
            <span className="px-2 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-100">
              Creator Mode
            </span>
            <span className="px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/40 text-emerald-100">
              Kid UI
            </span>
          </div>
        </header>

        {/* MAIN LAYOUT: LEFT CHAT + RIGHT SIDEBAR */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(260px,2fr)] gap-3 sm:gap-4 md:gap-5">

          {/* LEFT PANEL: Chat Box */}
          <section className="rounded-2xl border border-slate-800/80 bg-slate-900/80 shadow-xl backdrop-blur-sm flex flex-col">

            {/* Header */}
            <div className="px-3 sm:px-4 py-2 sm:py-3 border-b border-slate-800/80 flex items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-semibold text-slate-50">
                💬 Chat with BuildFlow Assistant
              </h2>
              <span className="text-[10px] sm:text-xs text-slate-400">
                Talk simple. I build.
              </span>
            </div>

            {/* Chat Content */}
            <div className="flex-1 flex flex-col">
              <div className="flex-1 px-3 sm:px-4 py-3 sm:py-4">
                <ChatBox projectId={projectId} />
              </div>

              {/* Bottom Info */}
              <div className="px-3 sm:px-4 py-2 sm:py-3 border-t border-slate-800/80 bg-slate-950/80">
                <p className="text-[10px] sm:text-xs text-slate-400">
                  Soon you’ll see buttons here for PM plan, UX preview,  
                  and DEV steps — and the sidebar will glow!
                </p>
              </div>
            </div>
          </section>

          {/* RIGHT PANEL: BuildFlow Assistant Sidebar */}
          <section className="h-full">
            <AgentSidebar
              sections={[
                {
                  id: "pm",
                  label: "Project Manager Plan",
                  status: "updated",
                  summary:
                    "1) Understand idea.\n2) Break into tiny steps.\n3) Guide UX + DEV.\n4) Keep everything simple.",
                },
                {
                  id: "ux",
                  label: "UX / UI Notes",
                  status: "working",
                  summary:
                    "Kid-friendly layout.\nMain chat simple.\nSidebar shows PM/UX/DEV clearly.",
                },
                {
                  id: "dev",
                  label: "Dev Agent Steps",
                  status: "idle",
                  summary:
                    "Wait for PM + UX.\nSmall safe code changes.\nAlways explain before editing.",
                },
              ]}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

