# 🤖 QA Agent System

A **Multi-Agent AI System** that automates every QA engineer's daily tasks — powered by Claude AI.

---

## 🧠 The 7 Agents

| Agent | What it does |
|---|---|
| 📋 Requirement Analyst | Reads Jira/Confluence sprint goals, extracts requirements |
| 🧪 Test Case Generator | Generates positive, negative, boundary test cases |
| 🗺️ RTM Generator | Maps requirements ↔ test cases with coverage % |
| 🚂 TestRail Manager | Creates TestRail-ready suite structure + CSV import |
| 🤖 Automation Script Generator | Selenium / RestAssured / Appium Java scripts |
| 🌿 Git & PR Manager | Branch names, git commands, PR descriptions |
| ⚡ Performance Test Planner | JMeter plans, KPI thresholds, load profiles |

---

## 🚀 Quick Start

### 1. Clone / download this project
```bash
cd qa-agent-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set your API key
```bash
cp .env.example .env
# Open .env and paste your Anthropic API key
# Get one from: https://console.anthropic.com
```

### 4. Start the app
```bash
npm start
# Opens at http://localhost:3000
```

---

## 📁 Project Structure

```
qa-agent-system/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── agents/
│   │   ├── config.js           # All 7 agents — identity, tools, system prompts
│   │   └── claudeService.js    # Claude API calls + chain runner
│   ├── components/
│   │   ├── Header.jsx          # Top navigation
│   │   ├── Dashboard.jsx       # Agent card grid
│   │   ├── AgentCard.jsx       # Individual agent card
│   │   ├── ChatWindow.jsx      # 1-on-1 agent chat
│   │   └── ChainView.jsx       # Multi-agent pipeline UI
│   ├── App.jsx                 # Root — state + routing
│   └── index.js                # React entry point
├── .env.example                # Copy to .env and add your API key
├── package.json
└── README.md
```

---

## 🔗 Two Modes

### 🏠 Agent Mode
Chat 1-on-1 with any agent. Each agent has quick-start prompts.

### ⛓️ Chain Mode
Agents talk to each other sequentially.
Output of Agent 1 → becomes input of Agent 2 → and so on.

**Preset Pipelines:**
- **Full Sprint Automation** → Requirement → TestCase → RTM → TestRail → Automation → Git
- **Test Case + RTM Only** → Requirement → TestCase → RTM
- **Automation Scripts Only** → TestCase → Automation → Git
- **Performance Testing** → Requirement → Performance

---

## 🔒 Production Security

> ⚠️ **Never expose your Anthropic API key in a frontend app deployed publicly.**

For production, create a simple backend proxy:

### Node.js / Express proxy (example)
```javascript
// server.js
const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/claude', async (req, res) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,   // safe — server side
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify(req.body)
  });
  const data = await response.json();
  res.json(data);
});

app.listen(4000);
```

Then in `claudeService.js`, change the URL to `http://localhost:4000/api/claude`
and remove the `x-api-key` header from the frontend.

---

## 🛠️ Customising Agents

All agent definitions live in `src/agents/config.js`.

To add a new agent:
```javascript
{
  id:           "myagent",
  name:         "My Custom Agent",
  icon:         "🔍",
  color:        "#FF4488",
  role:         "One line description",
  tools:        ["Tool1", "Tool2"],
  systemPrompt: `You are a ... agent. When given ..., you ...`,
  starterPrompts: [
    "Example prompt 1",
    "Example prompt 2",
  ],
}
```

Then add it to a flow in `AGENT_FLOWS` if you want it in a pipeline.

---

## 📦 Tech Stack

- **React 18** — UI
- **Claude Sonnet** (claude-sonnet-4-20250514) — AI backbone
- **Anthropic Messages API** — direct browser access (dev) / proxy (prod)
- Zero external UI libraries — pure CSS-in-JS
