"use client";

import React, { useState } from "react";

export default function CodeBlock({ code = "" }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="relative mb-3">
      <button
        onClick={copyToClipboard}
        className="absolute right-2 top-2 bg-neutral-700 hover:bg-neutral-600 
                   text-xs px-2 py-1 rounded"
      >
        {copied ? "Copied!" : "Copy"}
      </button>

      <pre className="bg-neutral-800 rounded p-3 text-sm overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

