"use client";

import { useState } from "react";

export default function ChatBox({ projectId }: { projectId: string }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { sender: "user" | "assistant"; text: string }[]
  >([]);

  async function sendMessage() {
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");

    // 🔥 CALL THE REAL SERVER: send.ts
const res = await fetch("/api/send-message", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    message: userText,
    projectId,
  }),
});

    const data = await res.json();

    // Expect response format:
    // { reply: "text from agent", pmOutput, uxOutput, devOutput }

    if (data.reply) {
      setMessages((prev) => [
        ...prev,
        { sender: "assistant", text: data.reply },
      ]);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        gap: "12px",
      }}
    >
      {/* Messages Log */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "10px",
          background: "rgba(255,255,255,0.55)",
          borderRadius: "12px",
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent:
                msg.sender === "user" ? "flex-end" : "flex-start",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                maxWidth: "75%",
                padding: "10px 14px",
                borderRadius: "16px",
                fontSize: "13px",
                background:
                  msg.sender === "user" ? "#ffdef2" : "rgba(255,255,255,0.8)",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask BuildFlow something cute… ✨"
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "999px",
            border: "1px solid #e2c7ff",
            background: "#fff",
            fontSize: "14px",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 18px",
            borderRadius: "999px",
            background: "#ff8fbd",
            border: "none",
            color: "white",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

