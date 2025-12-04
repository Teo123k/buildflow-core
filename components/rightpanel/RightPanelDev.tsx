"use client";

export default function RightPanelDev() {
  return (
    <div className="text-sm space-y-4">
      <div>
        <div className="font-semibold mb-1">File Structure</div>
        <pre className="bg-gray-100 p-2 rounded-md text-xs">
{`/app
/components
/stages
/rightpanel`}
        </pre>
      </div>

      <div>
        <div className="font-semibold mb-1">Build Logs</div>
        <div className="bg-gray-100 p-2 rounded-md text-xs text-gray-700">
          Build succeeded with no errors.
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Auth & API requirements will appear here.
      </div>
    </div>
  );
}

