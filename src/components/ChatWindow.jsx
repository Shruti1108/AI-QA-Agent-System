// ============================================================
//  components/ChatWindow.jsx
//  Chat UI for a single agent
// ============================================================
import React, { useRef, useEffect, useState } from "react";

export default function ChatWindow({ agent, messages, onSend, loading, onBack }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input);
    setInput("");
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>

      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button
          onClick={onBack}
          style={{
            background: "none", border: "1px solid #2a2a3a",
            color: "#555", padding: "6px 14px",
            cursor: "pointer", fontSize: 11, letterSpacing: 1,
          }}
        >
          ← BACK
        </button>
        <span style={{ fontSize: 24 }}>{agent.icon}</span>
        <div>
          <div style={{ color: agent.color, fontWeight: "bold", letterSpacing: 2, fontSize: 13 }}>
            {agent.name.toUpperCase()}
          </div>
          <div style={{ fontSize: 11, color: "#555" }}>{agent.role}</div>
        </div>
      </div>

      {/* Starter prompts — shown only when chat is empty */}
      {messages.length === 0 && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 8 }}>
            QUICK STARTS:
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {agent.starterPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => setInput(p)}
                style={{
                  fontSize: 11, padding: "6px 12px",
                  border: `1px solid ${agent.color}44`,
                  background: `${agent.color}08`,
                  color: agent.color, cursor: "pointer",
                  textAlign: "left", lineHeight: 1.4,
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div style={{
        border: `1px solid ${agent.color}28`,
        background: "rgba(5,5,15,0.85)",
        minHeight: 420, maxHeight: 500,
        overflowY: "auto", padding: 16, marginBottom: 10,
      }}>
        {messages.length === 0 && (
          <div style={{ color: "#2a2a3a", textAlign: "center", marginTop: 100, fontSize: 12 }}>
            Send a message to start working with this agent...
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              marginBottom: 18,
              display: "flex", flexDirection: "column",
              alignItems: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div style={{ fontSize: 10, color: "#3a3a4a", marginBottom: 4, letterSpacing: 1 }}>
              {msg.role === "user" ? "YOU" : agent.name.toUpperCase()} • {msg.time}
            </div>
            <div style={{
              maxWidth: "85%",
              padding: "12px 16px",
              fontSize: 12, lineHeight: 1.75,
              background: msg.role === "user"
                ? `${agent.color}12`
                : "rgba(18,18,32,0.95)",
              border: `1px solid ${msg.role === "user" ? agent.color + "40" : "#1e1e2e"}`,
              color: msg.role === "user" ? "#ddd" : "#c0c0c0",
              whiteSpace: "pre-wrap", wordBreak: "break-word",
            }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: agent.color, fontSize: 12 }}>
            <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>⟳</span>
            {agent.name} is thinking...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div style={{ display: "flex", gap: 8 }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && e.ctrlKey) handleSend(); }}
          placeholder={`Describe your task… (Ctrl+Enter to send)`}
          rows={3}
          style={{
            flex: 1,
            background: "rgba(10,10,22,0.9)",
            border: `1px solid ${agent.color}40`,
            color: "#ddd", padding: 12,
            fontSize: 12, resize: "none",
            outline: "none", fontFamily: "inherit",
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          style={{
            padding: "0 22px",
            background: loading ? "#0d0d18" : `${agent.color}18`,
            border: `1px solid ${agent.color}`,
            color: agent.color,
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: 12, letterSpacing: 2, opacity: loading ? 0.5 : 1,
          }}
        >
          {loading ? "..." : "SEND ▶"}
        </button>
      </div>

      <div style={{ fontSize: 10, color: "#333", marginTop: 6 }}>
        Ctrl + Enter to send
      </div>
    </div>
  );
}
