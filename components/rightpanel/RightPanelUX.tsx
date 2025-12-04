"use client";

export default function RightPanelUX() {
  return (
    <div className="text-sm space-y-5">
      <div>
        <div className="font-semibold mb-1">UX Score</div>
        <div className="text-3xl font-bold text-indigo-500">8.7</div>
      </div>

      <div>
        <div className="font-semibold">Improvement Suggestions</div>
        <ul className="list-disc pl-5 text-gray-600 space-y-1">
          <li>Increase header spacing</li>
          <li>Refine button hierarchy</li>
          <li>Improve contrast on labels</li>
        </ul>
      </div>

      <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg text-xs">
        Send to Dev Agent →
      </button>
    </div>
  );
}

