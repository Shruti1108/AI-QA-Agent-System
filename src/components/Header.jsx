// ============================================================
//  components/Header.jsx
// ============================================================
import React from "react";

export default function Header({ view, setView, setActiveAgent }) {
  const navItems = [
    { id: "dashboard", label: "🏠 Agents" },
    { id: "chain",     label: "⛓️ Chain"  },
  ];

  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 100,
      borderBottom: "1px solid rgba(0,212,255,0.2)",
      padding: "14px 32px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "rgba(10,10,20,0.95)", backdropFilter: "blur(12px)",
    }}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 26 }}>🤖</span>
        <div>
          <div style={{ fontSize: 17, fontWeight: "bold", color: "#00D4FF", letterSpacing: 3 }}>
            QA AGENT SYSTEM
          </div>
          <div style={{ fontSize: 10, color: "#555", letterSpacing: 3 }}>
            MULTI-AGENT • AI-POWERED • QA AUTOMATION
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", gap: 8 }}>
        {navItems.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => { setView(id); setActiveAgent(null); }}
            style={{
              padding: "6px 18px",
              border: `1px solid ${view === id ? "#00D4FF" : "#2a2a3a"}`,
              background: view === id ? "rgba(0,212,255,0.1)" : "transparent",
              color: view === id ? "#00D4FF" : "#555",
              cursor: "pointer", fontSize: 11, letterSpacing: 2,
              textTransform: "uppercase", transition: "all 0.2s",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
