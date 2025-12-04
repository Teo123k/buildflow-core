"use client";

import React from "react";

type AgentSectionId = "pm" | "ux" | "dev";

export type AgentSection = {
  id: AgentSectionId;
  label: string;
  status?: "idle" | "working" | "updated";
  summary?: string;
};

type AgentSidebarProps = {
  sections: AgentSection[];
};

const statusLabelMap: Record<NonNullable<AgentSection["status"]>, string> = {
  idle: "Idle",
  working: "Thinking…",
  updated: "Updated",
};

export function AgentSidebar({ sections }: AgentSidebarProps) {
  return (
    <aside className="h-full w-full rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/95 border border-slate-700/70 shadow-xl p-3 sm:p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-sm sm:text-base font-semibold text-slate-50">
          BuildFlow Assistant
        </h2>
        <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-200 border border-sky-500/40">
          PM → UX → DEV
        </span>
      </div>

      <p className="text-[10px] sm:text-xs text-slate-300/80 leading-snug">
        Main chat stays simple.  
        Here you see **clear plans** from:
        <span className="font-semibold text-sky-200"> PM</span>,{" "}
        <span className="font-semibold text-emerald-200"> UX</span>,{" "}
        <span className="font-semibold text-violet-200"> DEV</span>.
      </p>

      <div className="flex-1 flex flex-col gap-2 mt-1 overflow-y-auto custom-scrollbar">
        {sections.map((section) => {
          const isUpdated = section.status === "updated";
          const isWorking = section.status === "working";

          const baseBg =
            section.id === "pm"
              ? "from-sky-900/50 to-slate-900/70"
              : section.id === "ux"
              ? "from-emerald-900/40 to-slate-900/70"
              : "from-violet-900/45 to-slate-900/70";

          const ringColor =
            section.id === "pm"
              ? "ring-sky-400/60"
              : section.id === "ux"
              ? "ring-emerald-400/60"
              : "ring-violet-400/60";

          return (
            <section
              key={section.id}
              id={`agent-${section.id}`}
              className={[
                "rounded-xl border border-slate-700/70 bg-gradient-to-br p-2.5 sm:p-3 flex flex-col gap-1.5 transition-all duration-200",
                baseBg,
                isUpdated ? `ring-2 ${ringColor} shadow-[0_0_25px_rgba(56,189,248,0.35)]` : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex h-5 w-5 rounded-full bg-slate-900/80 border border-slate-700/90 items-center justify-center text-[10px]">
                    {section.id === "pm" && "PM"}
                    {section.id === "ux" && "UX"}
                    {section.id === "dev" && "DEV"}
                  </span>
                  <h3 className="text-xs sm:text-sm font-semibold text-slate-50">
                    {section.label}
                  </h3>
                </div>

                {section.status && (
                  <span
                    className={[
                      "text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-full border",
                      isWorking
                        ? "border-amber-400/60 bg-amber-500/15 text-amber-100"
                        : isUpdated
                        ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-100"
                        : "border-slate-500/70 bg-slate-800/80 text-slate-200",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {statusLabelMap[section.status]}
                  </span>
                )}
              </div>

              <p className="text-[10px] sm:text-xs leading-snug text-slate-100/90 whitespace-pre-line">
                {section.summary && section.summary.trim().length > 0 ? (
                  section.summary
                ) : (
                  <>
                    No summary yet.  
                    Once this agent works, you&apos;ll see a{" "}
                    <span className="font-semibold">kid-friendly plan</span>{" "}
                    here instead of code.
                  </>
                )}
              </p>
            </section>
          );
        })}
      </div>

      <div className="mt-1 pt-1 border-t border-slate-700/70">
        <p className="text-[9px] sm:text-[10px] text-slate-400 leading-snug">
          Tip: Main chat = <span className="font-semibold text-slate-100">simple questions</span>.  
          Sidebar = <span className="font-semibold text-sky-200">clear plans</span> step-by-step.
        </p>
      </div>
    </aside>
  );
}

