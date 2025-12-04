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
    <div>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Create New Project</h1>

      <div style={{ marginTop: 20 }}>
        <label style={{ display: "block", marginBottom: 8 }}>Project name</label>
        <input
          placeholder="My AI App"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <button
        onClick={createProject}
        style={{ marginTop: 20 }}
      >
        Create Project
      </button>
    </div>
  );
}

