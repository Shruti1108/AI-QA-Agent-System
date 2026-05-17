// ============================================================
//  components/AgentCard.jsx
// ============================================================
import React, { useState } from "react";

export default function AgentCard({ agent, messageCount, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? agent.color + "88" : agent.color + "30"}`,
        background: `linear-gradient(135deg, rgba(10,10,20,0.95), ${agent.color}08)`,
        padding: 20,
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow corner */}
      <div style={{
        position: "absolute", top: -20, right: -20,
        width: 80, height: 80, borderRadius: "50%",
        background: `radial-gradient(circle, ${agent.color}15 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      {/* Icon + Name + Tools */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
        <span style={{ fontSize: 28, lineHeight: 1 }}>{agent.icon}</span>
        <div>
          <div style={{ color: agent.color, fontWeight: "bold", fontSize: 12, letterSpacing: 1 }}>
            {agent.name.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 5 }}>
            {agent.tools.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 9, padding: "2px 7px",
                  border: `1px solid ${agent.color}44`,
                  color: agent.color, letterSpacing: 1,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Role description */}
      <div style={{ fontSize: 11, color: "#777", lineHeight: 1.7, marginBottom: 14 }}>
        {agent.role}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", fontSize: 11, color: agent.color }}>
        <span>▶</span>
        <span style={{ marginLeft: 6 }}>CHAT WITH AGENT</span>
        {messageCount > 0 && (
          <span style={{
            marginLeft: "auto",
            background: `${agent.color}20`,
            border: `1px solid ${agent.color}44`,
            padding: "2px 8px", fontSize: 10,
          }}>
            {messageCount} msg{messageCount !== 1 ? "s" : ""}
          </span>
        )}
      </div>
    </div>
  );
}
