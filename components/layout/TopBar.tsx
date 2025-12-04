"use client";

import StageNavigator from "./StageNavigator";

export default function TopBar({
  projectName,
  currentStage,
  onStageChange,
}: {
  projectName?: string;
  currentStage: "idea" | "plan" | "ux" | "dev" | "review";
  onStageChange: (stage: "idea" | "plan" | "ux" | "dev" | "review") => void;
}) {
  return (
    <div className="h-20 px-6 border-b bg-white flex items-center justify-between">
      <div className="text-lg font-semibold">{projectName || "BuildFlow"}</div>

      <StageNavigator currentStage={currentStage} onStageClick={onStageChange} />

      <div className="w-10 h-10 bg-gray-200 rounded-full" />
    </div>
  );
}

