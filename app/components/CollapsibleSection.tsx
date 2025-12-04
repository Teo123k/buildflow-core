"use client";

import React, { useState } from "react";

export default function CollapsibleSection({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left bg-neutral-700 px-3 py-2 rounded"
      >
        {open ? "▼" : "▶"} {title}
      </button>

      {open && (
        <div className="mt-2 p-3 bg-neutral-800 rounded">
          {children}
        </div>
      )}
    </div>
  );
}

