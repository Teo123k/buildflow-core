"use client";

export default function UXStageView() {
  return (
    <div className="flex flex-col items-center text-center gap-8">
      {/* Stage header */}
      <div className="text-2xl font-semibold">🎨 UX Design Stage</div>
      <div className="text-sm text-gray-500">Previewing your app’s visual structure</div>

      {/* Preview Frame */}
      <div className="w-full max-w-2xl bg-gray-100 rounded-xl border border-gray-300 shadow-sm overflow-hidden">
        <div className="h-96 flex items-center justify-center text-gray-400">
          (Future UX Preview Will Render Here)
        </div>
      </div>

      {/* Notes */}
      <div className="text-gray-500 text-sm max-w-xl">
        This is a placeholder preview. The UX agent will later generate real component layouts.
      </div>

      {/* Action Button */}
      <button className="px-6 py-2 bg-indigo-500 text-white rounded-lg text-sm">
        Send to Dev Agent →
      </button>
    </div>
  );
}

