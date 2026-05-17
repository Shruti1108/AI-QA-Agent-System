// ============================================================
//  App.jsx  — root component, wires everything together
// ============================================================
import React, { useState } from "react";
import Header      from "./components/Header";
import Dashboard   from "./components/Dashboard";
import ChatWindow  from "./components/ChatWindow";
import ChainView   from "./components/ChainView";
import { AGENTS }  from "./agents/config";
import { callClaude, runChain } from "./agents/claudeService";

export default function App() {
  // ── view state ─────────────────────────────────────────────
  const [view,        setView]        = useState("dashboard"); // "dashboard" | "agent" | "chain"
  const [activeAgent, setActiveAgent] = useState(null);

  // ── per-agent chat history ──────────────────────────────────
  const [conversations, setConversations] = useState({}); // { agentId: [{ role, content, time }] }
  const [loading,       setLoading]       = useState(false);

  // ── chain state ─────────────────────────────────────────────
  const [agentChain,   setAgentChain]   = useState([]);
  const [chainRunning, setChainRunning] = useState(false);
  const [chainIndex,   setChainIndex]   = useState(-1);
  const [chainResults, setChainResults] = useState({});

  // ── helpers ─────────────────────────────────────────────────
  const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const addMessage = (agentId, role, content) => {
    setConversations((prev) => ({
      ...prev,
      [agentId]: [...(prev[agentId] || []), { role, content, time: now() }],
    }));
  };

  // ── single-agent chat ────────────────────────────────────────
  const handleSendToAgent = async (agentId, text) => {
    const agent = AGENTS.find((a) => a.id === agentId);
    addMessage(agentId, "user", text);
    setLoading(true);
    try {
      const reply = await callClaude(agent.systemPrompt, text);
      addMessage(agentId, "agent", reply);
    } catch (err) {
      addMessage(agentId, "agent", `⚠️ Error: ${err.message}`);
    }
    setLoading(false);
  };

  // ── agent chain ──────────────────────────────────────────────
  const handleRunChain = async (userInput) => {
    setChainRunning(true);
    setChainResults({});
    const agentObjects = agentChain.map((id) => AGENTS.find((a) => a.id === id));

    await runChain(
      agentObjects,
      userInput,
      (agentId, result, error) => {
        setChainResults((prev) => ({
          ...prev,
          [agentId]: error ? `⚠️ Error: ${error}` : result,
        }));
      },
      (index) => setChainIndex(index),
    );

    setChainRunning(false);
  };

  // ── derived ──────────────────────────────────────────────────
  const currentAgent = AGENTS.find((a) => a.id === activeAgent);

  // ── render ───────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e0e0e0",
      fontFamily: "'Courier New', Courier, monospace",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Subtle grid background */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage:
          "linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px)," +
          "linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div style={{ position: "relative", zIndex: 5 }}>
        <Header
          view={view}
          setView={(v) => { setView(v); setActiveAgent(null); }}
          setActiveAgent={setActiveAgent}
        />

        <div style={{ padding: "28px 32px", maxWidth: 1200, margin: "0 auto" }}>

          {/* ── DASHBOARD ── */}
          {view === "dashboard" && !activeAgent && (
            <Dashboard
              agents={AGENTS}
              conversations={conversations}
              onSelectAgent={(id) => { setActiveAgent(id); setView("agent"); }}
            />
          )}

          {/* ── AGENT CHAT ── */}
          {view === "agent" && currentAgent && (
            <ChatWindow
              agent={currentAgent}
              messages={conversations[activeAgent] || []}
              loading={loading}
              onSend={(text) => handleSendToAgent(activeAgent, text)}
              onBack={() => { setView("dashboard"); setActiveAgent(null); }}
            />
          )}

          {/* ── CHAIN ── */}
          {view === "chain" && (
            <ChainView
              agents={AGENTS}
              agentChain={agentChain}
              setAgentChain={setAgentChain}
              chainRunning={chainRunning}
              chainIndex={chainIndex}
              chainResults={chainResults}
              onRun={handleRunChain}
            />
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes glow { 0%,100% { opacity:1; } 50% { opacity:0.55; } }
        ::-webkit-scrollbar       { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #2a2a3a; border-radius: 2px; }
      `}</style>
    </div>
  );
}
