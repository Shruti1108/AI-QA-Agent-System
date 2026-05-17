// ============================================================
//  components/ChainView.jsx
//  Multi-agent pipeline — agents talk to each other
// ============================================================
import React, { useRef, useEffect, useState } from "react";
import { AGENT_FLOWS } from "../agents/config";

export default function ChainView({ agents, agentChain, setAgentChain, chainRunning, chainIndex, chainResults, onRun }) {
  const [selectedFlow, setSelectedFlow] = useState("");
  const [chainInput, setChainInput]     = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chainResults]);

  const loadFlow = (flowName) => {
    setSelectedFlow(flowName);
    setAgentChain(AGENT_FLOWS[flowName]);
  };

  const toggleAgent = (id) => {
    setSelectedFlow("");
    setAgentChain((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>

      {/* Title */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: "#00D4FF", fontSize: 14, letterSpacing: 3, marginBottom: 6 }}>
          ⛓️ AGENT CHAIN — MULTI-AGENT PIPELINE
        </div>
        <div style={{ color: "#444", fontSize: 12 }}>
          Agents talk to each other — output of one becomes input of the next.
        </div>
      </div>

      {/* Preset flows */}
      <Section label="PRESET FLOWS">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {Object.keys(AGENT_FLOWS).map((flow) => (
            <button
              key={flow}
              onClick={() => loadFlow(flow)}
              style={{
                padding: "8px 16px", fontSize: 11,
                border: `1px solid ${selectedFlow === flow ? "#00D4FF" : "#2a2a3a"}`,
                background: selectedFlow === flow ? "rgba(0,212,255,0.1)" : "transparent",
                color: selectedFlow === flow ? "#00D4FF" : "#555",
                cursor: "pointer", letterSpacing: 1,
              }}
            >
              {flow}
            </button>
          ))}
        </div>
      </Section>

      {/* Custom chain builder */}
      <Section label="BUILD CUSTOM CHAIN — click agents to add / remove">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
          {agents.map((agent) => {
            const active = agentChain.includes(agent.id);
            return (
              <button
                key={agent.id}
                onClick={() => toggleAgent(agent.id)}
                style={{
                  padding: "6px 14px", fontSize: 11,
                  border: `1px solid ${active ? agent.color : "#2a2a3a"}`,
                  background: active ? `${agent.color}15` : "transparent",
                  color: active ? agent.color : "#555",
                  cursor: "pointer", transition: "all 0.15s",
                }}
              >
                {agent.icon} {agent.name}
              </button>
            );
          })}
        </div>

        {/* Pipeline visualisation */}
        {agentChain.length > 0 && (
          <div style={{
            display: "flex", alignItems: "center",
            flexWrap: "wrap", gap: 6,
            padding: 14,
            background: "rgba(5,5,15,0.8)",
            border: "1px solid #1a1a2e",
          }}>
            {agentChain.map((id, i) => {
              const agent  = agents.find((a) => a.id === id);
              const isNow  = chainIndex === i;
              const isDone = chainIndex > i || (chainIndex === -1 && chainResults[id] != null);
              return (
                <React.Fragment key={id}>
                  <div style={{
                    padding: "6px 12px", fontSize: 11,
                    border: `1px solid ${isNow ? agent.color : isDone ? "#00FF9440" : "#333"}`,
                    background: isNow ? `${agent.color}22` : isDone ? "rgba(0,255,148,0.04)" : "transparent",
                    color: isNow ? agent.color : isDone ? "#00FF94" : "#555",
                    animation: isNow ? "glow 1s ease-in-out infinite" : "none",
                  }}>
                    {isDone ? "✓ " : isNow ? "⟳ " : ""}
                    {agent.icon} {agent.name}
                  </div>
                  {i < agentChain.length - 1 && (
                    <span style={{ color: "#333", fontSize: 16 }}>→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </Section>

      {/* User input */}
      <Section label="YOUR INPUT — sent to the first agent">
        <textarea
          value={chainInput}
          onChange={(e) => setChainInput(e.target.value)}
          placeholder="e.g. Sprint goal: Build user authentication with login, register, forgot password. Jira Epic: AUTH-100"
          rows={5}
          style={{
            width: "100%",
            background: "rgba(10,10,20,0.9)",
            border: "1px solid #00D4FF40",
            color: "#ddd", padding: 12,
            fontSize: 12, resize: "vertical",
            outline: "none", fontFamily: "inherit",
            boxSizing: "border-box",
          }}
        />
        <button
          onClick={() => onRun(chainInput)}
          disabled={chainRunning || !chainInput.trim() || agentChain.length === 0}
          style={{
            marginTop: 10, padding: "10px 28px",
            background: chainRunning ? "#0d0d18" : "rgba(0,212,255,0.1)",
            border: "1px solid #00D4FF",
            color: "#00D4FF",
            cursor: chainRunning ? "not-allowed" : "pointer",
            fontSize: 12, letterSpacing: 2,
            opacity: (chainRunning || !chainInput.trim() || agentChain.length === 0) ? 0.5 : 1,
          }}
        >
          {chainRunning
            ? `⟳ RUNNING AGENT ${chainIndex + 1} / ${agentChain.length}…`
            : "▶ RUN AGENT CHAIN"}
        </button>
      </Section>

      {/* Results */}
      {Object.keys(chainResults).length > 0 && (
        <Section label="AGENT OUTPUTS">
          {agentChain.map((id) => {
            const agent  = agents.find((a) => a.id === id);
            const result = chainResults[id];
            if (result == null) return null;
            const isError = result.startsWith?.("⚠️");
            return (
              <div
                key={id}
                style={{
                  marginBottom: 16,
                  border: `1px solid ${isError ? "#FF6B6B44" : agent.color + "30"}`,
                  background: "rgba(5,5,15,0.85)",
                }}
              >
                {/* Agent header */}
                <div style={{
                  padding: "10px 16px",
                  borderBottom: `1px solid ${agent.color}20`,
                  background: `${agent.color}08`,
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span>{agent.icon}</span>
                  <span style={{ color: agent.color, fontSize: 12, letterSpacing: 2 }}>
                    {agent.name.toUpperCase()}
                  </span>
                  <span style={{ marginLeft: "auto", fontSize: 10, color: isError ? "#FF6B6B" : "#00FF94" }}>
                    {isError ? "✗ ERROR" : "✓ COMPLETED"}
                  </span>
                </div>
                {/* Output */}
                <div style={{
                  padding: 16, fontSize: 12, lineHeight: 1.75,
                  color: "#bbb", whiteSpace: "pre-wrap",
                  maxHeight: 380, overflowY: "auto",
                }}>
                  {result}
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </Section>
      )}
    </div>
  );
}

// Small reusable labelled section wrapper
function Section({ label, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 10 }}>
        {label}
      </div>
      {children}
    </div>
  );
}
