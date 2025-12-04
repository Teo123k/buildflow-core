"use client";

export default function RightPanelReview() {
  return (
    <div className="text-sm space-y-3">
      <div className="font-semibold">Deployment</div>
      <ul className="list-disc pl-5 text-gray-600 text-sm space-y-1">
        <li>Demo link (coming soon)</li>
        <li>GitHub repo (coming soon)</li>
      </ul>

      <div className="text-xs text-gray-500">
        This panel will later show version history & release notes.
      </div>
    </div>
  );
}

