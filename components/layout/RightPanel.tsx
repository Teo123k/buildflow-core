"use client";

import RightPanelIdea from "../rightpanel/RightPanelIdea";
import RightPanelPlan from "../rightpanel/RightPanelPlan";
import RightPanelUX from "../rightpanel/RightPanelUX";
import RightPanelDev from "../rightpanel/RightPanelDev";
import RightPanelReview from "../rightpanel/RightPanelReview";

export default function RightPanel({
  currentStage,
}: {
  currentStage: "idea" | "plan" | "ux" | "dev" | "review";
}) {
  return (
    <div className="w-72 border-l bg-white p-4 hidden lg:block overflow-y-auto">
      {currentStage === "idea" && <RightPanelIdea />}
      {currentStage === "plan" && <RightPanelPlan />}
      {currentStage === "ux" && <RightPanelUX />}
      {currentStage === "dev" && <RightPanelDev />}
      {currentStage === "review" && <RightPanelReview />}
    </div>
  );
}

