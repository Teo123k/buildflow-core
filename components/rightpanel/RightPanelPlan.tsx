"use client";

export default function RightPanelPlan() {
  return (
    <div className="text-sm space-y-3">
      <div className="font-semibold">Planning Notes</div>
      <ul className="list-disc pl-5 text-gray-600 space-y-1">
        <li>Key tasks for next steps</li>
        <li>Risks & considerations</li>
        <li>Dependencies</li>
      </ul>
    </div>
  );
}

