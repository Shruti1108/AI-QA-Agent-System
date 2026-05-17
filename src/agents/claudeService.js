// ============================================================
//  agents/claudeService.js
//  All Claude API calls go through here
// ============================================================

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const MODEL           = "claude-sonnet-4-20250514";
const MAX_TOKENS      = 2000;

/**
 * Send a message to Claude with a given system prompt.
 *
 * @param {string} systemPrompt  - The agent's personality / instructions
 * @param {string} userMessage   - What the user typed
 * @param {string} context       - Output from the previous agent in a chain (optional)
 * @returns {Promise<string>}    - Claude's response text
 */
export async function callClaude(systemPrompt, userMessage, context = "") {
  const fullMessage = context
    ? `CONTEXT FROM PREVIOUS AGENT:\n${context}\n\nNEW TASK:\n${userMessage}`
    : userMessage;

  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // NOTE: In production, NEVER expose your API key in the frontend.
      // Use a backend proxy server (Node/Express or Python/FastAPI) that
      // holds the key and forwards requests. See README for details.
      "x-api-key": process.env.REACT_APP_ANTHROPIC_API_KEY || "",
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model:      MODEL,
      max_tokens: MAX_TOKENS,
      system:     systemPrompt,
      messages:   [{ role: "user", content: fullMessage }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `HTTP ${response.status}`);
  }

  const data = await response.json();
  return (data.content || []).map((b) => b.text || "").join("\n");
}

/**
 * Run a chain of agents sequentially.
 * Each agent receives the previous agent's output as context.
 *
 * @param {Array}    agentList   - Array of agent config objects (from AGENTS)
 * @param {string}   userInput   - Initial user input (sent to first agent)
 * @param {Function} onAgentDone - Callback(agentId, result) called after each agent finishes
 * @param {Function} onAgentStart- Callback(index) called when an agent starts
 */
export async function runChain(agentList, userInput, onAgentDone, onAgentStart) {
  let context = "";

  for (let i = 0; i < agentList.length; i++) {
    const agent = agentList[i];
    onAgentStart(i);

    try {
      const result = await callClaude(agent.systemPrompt, userInput, context);
      context = result; // pass output forward to next agent
      onAgentDone(agent.id, result, null);
    } catch (error) {
      onAgentDone(agent.id, null, error.message);
      break; // stop chain on error
    }
  }

  onAgentStart(-1); // signal chain finished
}
