"use client";

export default function PlanStageView() {
  return (
    <div className="flex flex-col items-center text-center gap-8">
      {/* Stage Header */}
      <div className="text-2xl font-semibold">🧩 Plan Stage</div>
      <div className="text-sm text-gray-500">Organizing the structure of your project</div>

      {/* Three-Card Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* Features */}
        <div className="bg-white p-6 rounded-xl shadow-sm text-left">
          <div className="font-semibold mb-2">Features</div>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Placeholder feature #1</li>
            <li>Placeholder feature #2</li>
            <li>Placeholder feature #3</li>
          </ul>
        </div>

        {/* Requirements */}
        <div className="bg-white p-6 rounded-xl shadow-sm text-left">
          <div className="font-semibold mb-2">Requirements</div>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Requirement A</li>
            <li>Requirement B</li>
            <li>Requirement C</li>
          </ul>
        </div>

        {/* Roadmap */}
        <div className="bg-white p-6 rounded-xl shadow-sm text-left">
          <div className="font-semibold mb-2">Roadmap</div>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Step 1</li>
            <li>Step 2</li>
            <li>Step 3</li>
          </ul>
        </div>
      </div>

      {/* Risks & Notes Card */}
      <div className="bg-white p-8 rounded-xl shadow-sm w-full max-w-3xl text-left">
        <div className="font-semibold mb-2">Risks & Notes</div>
        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          <li>Potential performance issues</li>
          <li>Assumptions about timelines</li>
          <li>API dependencies</li>
        </ul>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-2">
        <button className="px-6 py-2 bg-gray-200 rounded-lg text-sm">
          Request Changes
        </button>
        <button className="px-6 py-2 bg-indigo-500 text-white rounded-lg text-sm">
          Approve Plan →
        </button>
      </div>
    </div>
  );
}

