// ============================================================
//  components/Dashboard.jsx
//  Grid of all agent cards
// ============================================================
import React from "react";
import AgentCard from "./AgentCard";

export default function Dashboard({ agents, conversations, onSelectAgent }) {
  return (
    <div>
      <div style={{ marginBottom: 28, textAlign: "center" }}>
        <div style={{ color: "#00D4FF", fontSize: 12, letterSpacing: 4, marginBottom: 8 }}>
          SELECT AN AGENT TO START
        </div>
        <div style={{ color: "#333", fontSize: 11 }}>
          Each agent specialises in one QA task. Click any card to open a chat.
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
        gap: 16,
      }}>
        {agents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            messageCount={Math.floor((conversations[agent.id]?.length || 0) / 2)}
            onClick={() => onSelectAgent(agent.id)}
          />
        ))}
      </div>
    </div>
  );
}
