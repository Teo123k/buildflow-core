"use client";

import { useState } from "react";
import TopBar from "./TopBar";
import SidebarProjects from "./SidebarProjects";
import StageCanvas from "./StageCanvas";
import RightPanel from "./RightPanel";
import AgentChatDrawer from "./AgentChatDrawer";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [currentStage, setCurrentStage] = useState<
    "idea" | "plan" | "ux" | "dev" | "review"
  >("idea");

  const [chatOpen, setChatOpen] = useState(false);

  const stageToAgent = {
    idea: "Project Manager",
    plan: "Project Manager",
    ux: "UX Designer",
    dev: "Developer",
    review: "Q/A Agent",
  };

  return (
    <>
      {/* Outer workspace wrapper */}
      <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">

        {/* TOP BAR */}
        <div className="w-full shadow-sm bg-white z-20">
          <TopBar
            projectName="My Project"
            currentStage={currentStage}
            onStageChange={setCurrentStage}
          />
        </div>

        {/* MAIN 3-COLUMN WORKSPACE */}
        <div className="flex flex-1 overflow-hidden">

          {/* LEFT SIDEBAR */}
          <div className="w-60 border-r bg-white flex-shrink-0 overflow-y-auto">
            <SidebarProjects
              onOpenChat={() => setChatOpen(true)}
              currentAgent={stageToAgent[currentStage]}
            />
          </div>

          {/* CENTER CANVAS */}
          <div className="flex-1 overflow-y-auto flex justify-center">
            <div className="w-full max-w-5xl px-10 py-10">
              <StageCanvas currentStage={currentStage} />
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="w-72 border-l bg-white flex-shrink-0 overflow-y-auto">
            <RightPanel currentStage={currentStage} />
          </div>
        </div>
      </div>

      {/* FLOATING CHAT DRAWER */}
      <AgentChatDrawer
        isOpen={chatOpen}
        currentAgent={stageToAgent[currentStage]}
        onClose={() => setChatOpen(false)}
      />
    </>
  );
}

