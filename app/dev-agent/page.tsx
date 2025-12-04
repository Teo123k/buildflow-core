"use client";

import React, { useEffect, useRef, useState } from "react";
import MessageBubble from "../components/MessageBubble";
import ReactMarkdown from "react-markdown";
import CodeBlock from "../components/CodeBlock";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ParsedSections = {
  summary?: string;
  diagnosis?: string;
  plan?: string;
  actions?: string;
  code?: string;
  future?: string;
  raw?: string;
};

const MAX_HISTORY = 20;

// Helper: parse the latest assistant reply into sections based on headings
function parseAssistantSections(content: string): ParsedSections {
  const markers = [
    { key: "summary", label: "1) SUMMARY" },
    { key: "diagnosis", label: "2) DIAGNOSIS" },
    { key: "plan", label: "3) PLAN" },
    { key: "actions", label: "4) STEP-BY-STEP ACTIONS" },
    { key: "code", label: "5) CODE CHANGES" },
    { key: "future", label: "6) FUTURE IMPACT" },
  ];

  const lowerContent = content.toLowerCase();
  const positions: { key: keyof ParsedSections; index: number; label: string }[] = [];

  // Find where each label appears
  for (const m of markers) {
    const idx = lowerContent.indexOf(m.label.toLowerCase());
    if (idx !== -1) {
      positions.push({ key: m.key as keyof ParsedSections, index: idx, label: m.label });
    }
  }

  if (!positions.length) {
    return { raw: content }; // no structure detected, just return raw
  }

  // Sort by position in text
  positions.sort((a, b) => a.index - b.index);

  const result: ParsedSections = {};
  for (let i = 0; i < positions.length; i++) {
    const { key, index, label } = positions[i];
    const start = index + label.length;
    const end = i + 1 < positions.length ? positions[i + 1].index : content.length;
    const sectionText = content.slice(start, end).trim();
    (result as any)[key] = sectionText;
  }

  return result;
}

const renderMarkdown = (text: string | undefined) => {
  if (!text) return null;

  return (
    <ReactMarkdown
      components={{
        code({ inline, children }) {
          if (inline) {
            return (
              <code className="bg-neutral-800/80 px-1 rounded text-xs">
                {children}
              </code>
            );
          }
          return <CodeBlock code={String(children).trim()} />;
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
};

export default function DevAgentPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const chatRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMessage: ChatMessage = { role: "user", content: trimmed };
    const updated = [...messages, newMessage];

    const trimmedHistory =
      updated.length > MAX_HISTORY
        ? updated.slice(updated.length - MAX_HISTORY)
        : updated;

    setMessages(trimmedHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/dev-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: trimmedHistory }),
      });

      const data = await res.json();

      const replyText =
        typeof data.reply === "string"
          ? data.reply
          : "Dev Agent did not return a valid reply.";

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: replyText,
      };

      setMessages((prev) => {
        const next = [...prev, assistantMessage];
        return next.length > MAX_HISTORY
          ? next.slice(next.length - MAX_HISTORY)
          : next;
      });
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Dev Agent request failed. Please check your server and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Enter = send, Shift+Enter = newline
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Get latest assistant message for the right panel
  const latestAssistant = [...messages].reverse().find((m) => m.role === "assistant");
  const parsed = latestAssistant
    ? parseAssistantSections(latestAssistant.content)
    : {};

  return (
    <div className="min-h-screen bg-black text-white flex flex-col p-6">
      <h1 className="text-3xl font-bold text-center mb-4">
        BuildFlow Dev Agent
      </h1>

      <div className="flex flex-col lg:flex-row w-full gap-4">
        {/* LEFT: Chat section */}
        <div className="flex-1 flex flex-col">
          <div
            ref={chatRef}
            className="w-full h-[68vh] bg-neutral-900 rounded-2xl p-4 
                       overflow-y-scroll border border-neutral-800 shadow-sm"
          >
            {messages.map((msg, i) => (
              <MessageBubble
                key={i}
                role={msg.role}
                content={msg.content}
              />
            ))}

            {loading && (
              <p className="text-blue-400/80 mt-2 text-sm">
                Agent is thinking…
              </p>
            )}
          </div>

          {/* INPUT */}
          <div className="w-full flex flex-col mt-4">
            <textarea
              className="w-full bg-neutral-900 text-white p-3 rounded-xl 
                         border border-neutral-800 h-28 resize-none
                         focus:outline-none focus:ring-2 focus:ring-blue-500/70"
              placeholder="Write your question or error here.
Shift+Enter = new line, Enter = send"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="mt-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 
                         px-6 py-3 rounded-xl font-semibold transition w-full 
                         disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send to Agent"}
            </button>
          </div>
        </div>

        {/* RIGHT: Structured breakdown (desktop only) */}
        <div
          className="w-full lg:w-[34%] bg-neutral-950/90 border border-neutral-800
                     rounded-2xl p-4 shadow-sm hidden lg:block"
        >
          <h2 className="text-lg font-semibold mb-3 text-white/90">
            Agent Breakdown
          </h2>

          {!latestAssistant && (
            <p className="text-sm text-white/50">
              Send a question to the agent. The latest answer will be
              summarized here into clear sections.
            </p>
          )}

          {latestAssistant && (
            <div className="space-y-4 text-sm">
              {/* IMPORTANT BOXES: Summary, Actions, Code */}
              {parsed.summary && (
                <div className="bg-neutral-900 border border-white/10 rounded-2xl p-4 shadow-sm">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/50 mb-2">
                    Summary
                  </div>
                  <div className="text-white/85 leading-relaxed">
                    {renderMarkdown(parsed.summary)}
                  </div>
                </div>
              )}

              {parsed.actions && (
                <div className="bg-neutral-900 border border-white/10 rounded-2xl p-4 shadow-sm">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/50 mb-2">
                    Step-by-step Actions
                  </div>
                  <div className="text-white/85 leading-relaxed">
                    {renderMarkdown(parsed.actions)}
                  </div>
                </div>
              )}

              {parsed.code && (
                <div className="bg-neutral-900 border border-white/10 rounded-2xl p-4 shadow-sm">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/50 mb-2">
                    Code Changes
                  </div>
                  <div className="text-white/85 leading-relaxed">
                    {renderMarkdown(parsed.code)}
                  </div>
                </div>
              )}

              {/* LIGHTER SECTIONS: Diagnosis, Plan, Future */}
              {parsed.diagnosis && (
                <div className="mt-2">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/40 mb-1">
                    Diagnosis
                  </div>
                  <div className="border-t border-white/10 pt-2 text-white/80 leading-relaxed">
                    {renderMarkdown(parsed.diagnosis)}
                  </div>
                </div>
              )}

              {parsed.plan && (
                <div className="mt-3">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/40 mb-1">
                    Plan
                  </div>
                  <div className="border-t border-white/10 pt-2 text-white/80 leading-relaxed">
                    {renderMarkdown(parsed.plan)}
                  </div>
                </div>
              )}

              {parsed.future && (
                <div className="mt-3">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/40 mb-1">
                    Future Impact
                  </div>
                  <div className="border-t border-white/10 pt-2 text-white/80 leading-relaxed">
                    {renderMarkdown(parsed.future)}
                  </div>
                </div>
              )}

              {/* Fallback: if parsing failed, show raw */}
              {!parsed.summary &&
                !parsed.diagnosis &&
                !parsed.plan &&
                !parsed.actions &&
                !parsed.code &&
                !parsed.future &&
                parsed.raw && (
                  <div className="bg-neutral-900 border border-white/10 rounded-2xl p-4 shadow-sm">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/50 mb-2">
                      Agent Reply
                    </div>
                    <div className="text-white/85 leading-relaxed">
                      {renderMarkdown(parsed.raw)}
                    </div>
                  </div>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

