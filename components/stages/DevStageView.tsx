"use client";

export default function DevStageView() {
  return (
    <div className="flex flex-col items-center text-center gap-8">
      {/* Header */}
      <div className="text-2xl font-semibold">💻 Development Stage</div>
      <div className="text-sm text-gray-500">
        Reviewing generated code, diffs, and build results
      </div>

      {/* Code Diff Block */}
      <div className="bg-white w-full max-w-3xl shadow-sm rounded-xl p-6 text-left border">
        <div className="font-semibold mb-3">Code Diff</div>

        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
          <pre>
{`+ export function example() {
+   return "BuildFlow is generating code!";
+ }`}
          </pre>
        </div>
      </div>

      {/* Build Results */}
      <div className="bg-white w-full max-w-3xl shadow-sm rounded-xl p-6 text-left border">
        <div className="font-semibold mb-3">Build Results</div>
        <ul className="text-gray-700 text-sm space-y-1">
          <li className="text-green-600">✔ Build step completed</li>
          <li className="text-green-600">✔ No type errors</li>
          <li className="text-yellow-600">⚠ Some optional warnings</li>
        </ul>
      </div>

      {/* Error / Warning Section */}
      <div className="bg-white w-full max-w-3xl shadow-sm rounded-xl p-6 text-left border">
        <div className="font-semibold mb-3">Warnings / Errors</div>
        <p className="text-gray-600 text-sm">
          No errors detected in this build. Future runs may include logs,
          stack traces, or auth requirements.
        </p>
      </div>
    </div>
  );
}

