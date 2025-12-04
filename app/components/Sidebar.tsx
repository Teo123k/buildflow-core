"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Project = {
  id: string;
  name: string;
  createdAt: number;
  pmOutput: string;
  uxOutput: string;
  devOutput: string;
};

export default function Sidebar() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  async function loadProjects() {
    try {
      const res = await fetch("/api/projects", { cache: "no-store" });
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error("Failed to load projects:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();

    const name = newName.trim();
    if (!name) return;

    try {
      setCreating(true);

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();

      if (data.ok && data.project) {
        setNewName("");
        await loadProjects();
        router.push(`/project/${data.project.id}`);
      }
    } catch (err) {
      console.error("Create project failed:", err);
    } finally {
      setCreating(false);
    }
  }

  return (
    <aside
      style={{
        width: "280px",
        borderRight: "1px solid #f0d8ff",
        background:
          "linear-gradient(180deg, #ffe8f3 0%, #fff5de 40%, #e8f5ff 100%)",
        padding: "16px 14px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      {/* Friendly header */}
      <div
        style={{
          padding: "10px 12px",
          borderRadius: "14px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            fontSize: "16px",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span>🌈</span>
          <span>BuildFlow Playground</span>
        </div>

        <div
          style={{
            fontSize: "12px",
            color: "#555",
            marginTop: "4px",
          }}
        >
          Give your idea a cute name and let the AI help you build it.
        </div>
      </div>

      {/* New project input */}
      <form
        onSubmit={handleCreateProject}
        style={{
          display: "flex",
          gap: "8px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="New idea name..."
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{
            flex: 1,
            padding: "8px 10px",
            fontSize: "13px",
            borderRadius: "999px",
            border: "1px solid #f1bde7",
            outline: "none",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
          }}
        />
        <button
          type="submit"
          disabled={creating}
          style={{
            padding: "8px 10px",
            borderRadius: "999px",
            border: "none",
            backgroundColor: "#ff8fb3",
            color: "#fff",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            opacity: creating ? 0.6 : 1,
          }}
        >
          +
        </button>
      </form>

      {/* Helper text */}
      <div
        style={{
          fontSize: "11px",
          color: "#666",
          marginTop: "-6px",
          paddingLeft: "4px",
        }}
      >
        Example: “Yoga Retreat App”, “Muffin Shop Website”, “AI Chef Helper”
      </div>

      {/* Project list */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          marginTop: "4px",
        }}
      >
        <div
          style={{
            fontSize: "12px",
            color: "#774f80",
            marginBottom: "6px",
            fontWeight: 600,
            paddingLeft: "4px",
          }}
        >
          My ideas
        </div>

        {loading ? (
          <div style={{ fontSize: "13px", color: "#555", paddingLeft: "4px" }}>
            Loading your ideas...
          </div>
        ) : projects.length === 0 ? (
          <div style={{ fontSize: "13px", color: "#666", paddingLeft: "4px" }}>
            No ideas yet. Type a name above and press + ✨
          </div>
        ) : (
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            {projects.map((project) => {
              const isActive = pathname?.includes(`/project/${project.id}`);

              return (
                <li key={project.id}>
                  <button
                    onClick={() => router.push(`/project/${project.id}`)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "8px 10px",
                      borderRadius: "12px",
                      border: "none",
                      cursor: "pointer",
                      backgroundColor: isActive
                        ? "rgba(255, 255, 255, 0.9)"
                        : "rgba(255, 255, 255, 0.6)",
                      boxShadow: isActive
                        ? "0 3px 8px rgba(0,0,0,0.06)"
                        : "none",
                      fontSize: "13px",
                      color: "#333",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <span>{isActive ? "⭐" : "✨"}</span>
                      <span>{project.name}</span>
                    </div>

                    <div
                      style={{
                        fontSize: "11px",
                        color: "#888",
                        marginTop: "2px",
                        paddingLeft: "20px",
                      }}
                    >
                      {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}

