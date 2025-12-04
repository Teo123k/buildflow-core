"use client";

export default function ReviewStageView() {
  return (
    <div className="flex flex-col items-center text-center gap-8">
      
      {/* Stage Header */}
      <div className="text-2xl font-semibold">🚀 Review Stage</div>
      <div className="text-sm text-gray-500">
        Final summary, deployment, and next steps
      </div>

      {/* Illustration */}
      <div className="text-6xl">🎉</div>

      {/* Summary Card */}
      <div className="bg-white shadow-sm rounded-xl p-8 w-full max-w-2xl text-left border">
        <div className="font-semibold mb-3 text-lg">Project Summary</div>
        <ul className="list-disc pl-5 text-gray-700 space-y-1 text-sm">
          <li>Your idea was refined and structured by the Project Manager.</li>
          <li>A complete development plan was generated.</li>
          <li>UX layout previews were created and improved.</li>
          <li>Development stage produced code and builds.</li>
        </ul>
      </div>

      {/* Deployment / Links Card */}
      <div className="bg-white shadow-sm rounded-xl p-8 w-full max-w-2xl text-left border">
        <div className="font-semibold mb-3 text-lg">Deployment & Resources</div>
        <div className="flex flex-col gap-2 text-sm">
          <div className="text-blue-600 underline cursor-pointer">
            Live Demo (coming soon)
          </div>
          <div className="text-blue-600 underline cursor-pointer">
            GitHub Repository (coming soon)
          </div>
          <div className="text-blue-600 underline cursor-pointer">
            Documentation (coming soon)
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button className="px-6 py-2 bg-indigo-500 text-white rounded-lg text-sm">
        Start Next Iteration →
      </button>
    </div>
  );
}

