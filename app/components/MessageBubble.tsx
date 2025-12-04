"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import CodeBlock from "./CodeBlock";

export default function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <div
      className={`mb-6 p-3 rounded-lg ${
        isUser ? "bg-blue-900/40 text-blue-200" : "bg-neutral-800 text-white"
      }`}
    >
      <div className="text-xs opacity-70 mb-1">
        {isUser ? "You" : "Agent"}
      </div>

      <ReactMarkdown
        components={{
          code({ node, inline, children }) {
            if (inline) {
              return (
                <code className="bg-neutral-700 px-1 rounded">
                  {children}
                </code>
              );
            }
            return (
              <CodeBlock code={String(children).trim()} />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

