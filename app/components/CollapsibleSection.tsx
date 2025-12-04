"use client";

import React, { useState } from "react";

export default function CollapsibleSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4">
      {/* HEADER BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="
          w-full 
          flex items-center justify-between
          bg-neutral-700 
          px-3 py-2 
          rounded 
          font-medium
        "
      >
        <span className="flex-1">{title}</span>
        <span className="text-sm">{open ? "▼" : "▶"}</span>
      </button>

      {/* COLLAPSED CONTENT */}
      {open && (
        <div
          className="
            mt-2 
            p-3 
            bg-neutral-800 
            rounded 
            text-sm 
            leading-relaxed
          "
        >
          {children}
        </div>
      )}
    </div>
  );
}

