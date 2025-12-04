"use client";

import IdeaStageView from "../stages/IdeaStageView";
import PlanStageView from "../stages/PlanStageView";
import UXStageView from "../stages/UXStageView";
import DevStageView from "../stages/DevStageView";
import ReviewStageView from "../stages/ReviewStageView";

export default function StageCanvas({
  currentStage,
}: {
  currentStage: "idea" | "plan" | "ux" | "dev" | "review";
}) {
  return (
    <div className="flex-1 flex justify-center px-10 py-10">
      <div className="w-full max-w-4xl">

        {/* IDEA STAGE */}
        {currentStage === "idea" && <IdeaStageView />}

        {/* PLAN STAGE */}
        {currentStage === "plan" && <PlanStageView />}

        {/* UX STAGE */}
        {currentStage === "ux" && <UXStageView />}

        {/* DEV STAGE */}
        {currentStage === "dev" && <DevStageView />}

        {/* REVIEW STAGE */}
        {currentStage === "review" && <ReviewStageView />}

      </div>
    </div>
  );
}

