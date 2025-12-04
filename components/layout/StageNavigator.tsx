"use client";

import { useState } from "react";

type StageId = "idea" | "plan" | "ux" | "dev" | "review";

interface StageNavigatorProps {
  currentStage: StageId;
  onStageClick: (stage: StageId) => void;
}

const stages: { id: StageId; icon: string; label: string }[] = [
  { id: "idea", icon: "🌱", label: "Idea" },
  { id: "plan", icon: "🧩", label: "Plan" },
  { id: "ux", icon: "🎨", label: "UX" },
  { id: "dev", icon: "💻", label: "Dev" },
  { id: "review", icon: "🚀", label: "Review" },
];

export default function StageNavigator({ currentStage, onStageClick }: StageNavigatorProps) {
  return (
    <div className="flex flex-col items-center">
      {/* Icon Row */}
      <div className="flex items-center gap-8">
        {stages.map((stage) => (
          <button
            key={stage.id}
            onClick={() => onStageClick(stage.id)}
            className={`flex flex-col items-center transition ${
              currentStage === stage.id ? "scale-110" : "opacity-70 hover:opacity-100"
            }`}
          >
            <div className="text-2xl">{stage.icon}</div>
            <div className="text-xs mt-1">{stage.label}</div>
          </button>
        ))}
      </div>

      {/* Indicator bar */}
      <div className="relative w-full h-2 mt-1">
        <div
          className="absolute h-1 bg-indigo-500 rounded transition-all duration-300"
          style={{
            width: "50px",
            transform: `translateX(${stages.findIndex((s) => s.id === currentStage) * 80}px)`,
          }}
        />
      </div>
    </div>
  );
}

