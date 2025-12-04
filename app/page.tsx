"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState("");

  async function createProject() {
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    const project = await res.json();
    router.push(`/project/${project.id}`);
  }

  return (
    <div className="flex min-h-screen w-full bg-slate-950 text-white">
      {/* LEFT SIDEBAR IS AUTO-INJECTED BY layout.tsx */}

      {/* MAIN CONTENT (CENTERED) */}
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md bg-slate-900/60 border border-slate-700 rounded-xl p-8 shadow-lg">
          <h1 className="text-2xl font-semibold mb-6 text-center">
            What do you want to build today?
          </h1>

          <div className="flex flex-col space-y-4">
            <div>
              <label className="block mb-2 text-sm text-slate-300">
                Project Name
              </label>
              <input
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="My AI App"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <button
              onClick={createProject}
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 transition px-4 py-2 font-medium"
            >
              Create Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

