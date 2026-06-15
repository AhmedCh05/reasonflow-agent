# 🤖 ReasonFlow — AI Reasoning Agent

> **Microsoft Agents League Hackathon** · Reasoning Agents Category
> Powered by **Azure AI Foundry + Foundry IQ**

---

## What It Does

ReasonFlow is a **5-phase autonomous reasoning agent** that takes raw project requirements and produces a complete, professional project plan. Each phase uses the **Foundry Agent Service** (with optional **Foundry IQ** knowledge grounding) and streams its thinking in real time.

| Phase | Agent Output |
|-------|-------------|
| 📋 **Parse Requirements** | Project name, goals, user types, constraints, complexity |
| 🧩 **Decompose Tasks** | Epics → Stories → Tasks with story points & hours |
| 📅 **Estimate Timeline** | Sprint plan, milestones, team roles, risk register |
| 🏗️ **Design Architecture** | System components, tech stack, API design, data models |
| 🗂️ **Create Project Plan** | KPIs, budget breakdown, critical path, post-launch roadmap |

---

## Quick Start

### Prerequisites
- Node.js 18+
- Azure subscription
- Azure AI Foundry project with a GPT-4o deployment
- (Optional) Foundry IQ knowledge base

### 1. Install

```bash
cd reasoning-agent
npm install            # root concurrently
npm run install:all    # installs server/ and client/ deps
```

### 2. Configure

```bash
cd server
cp .env.example .env
# Edit .env with your Azure credentials
```

**Minimum config (API key auth):**
```env
AZURE_FOUNDRY_PROJECT_ENDPOINT=https://<resource>.services.ai.azure.com/api/projects/<project>
AZURE_FOUNDRY_API_KEY=<your-key>
AZURE_OPENAI_DEPLOYMENT=gpt-4o
```

**With Foundry IQ knowledge grounding:**
```env
AZURE_FOUNDRY_PROJECT_ENDPOINT=https://<resource>.services.ai.azure.com/api/projects/<project>
AZURE_FOUNDRY_API_KEY=<your-key>
AZURE_OPENAI_DEPLOYMENT=gpt-4o
FOUNDRY_IQ_MCP_ENDPOINT=https://<search>.search.windows.net/knowledgebases/<kb-name>/mcp
```

### 3. Run

```bash
cd ..
npm run dev
# Server → http://localhost:3001
# Client → http://localhost:3000
```

---

## How to get the credentials

1. Go to **https://ai.azure.com** → open your project
2. **Project overview** → copy the **Project endpoint** (`AZURE_FOUNDRY_PROJECT_ENDPOINT`)
3. **Settings → Keys** → copy a key (`AZURE_FOUNDRY_API_KEY`)
4. **Models + endpoints** → copy your deployment name (`AZURE_OPENAI_DEPLOYMENT`)
5. (Optional) **Foundry IQ** tab → create a knowledge base → copy the **MCP endpoint** (`FOUNDRY_IQ_MCP_ENDPOINT`)

No `az login` needed when using an API key.

---

## Architecture

```
reasoning-agent/
├── server/
│   ├── index.js                      ← bootstrap, async agent init
│   └── src/
│       ├── app.js                    ← Express setup
│       ├── config/
│       │   ├── env.js                ← config + validation
│       │   └── foundry.js            ← AIProjectClient singleton
│       ├── routes/
│       │   ├── analyze.js            ← POST /api/analyze  (5-phase SSE)
│       │   └── health.js             ← GET  /api/health
│       ├── services/
│       │   ├── foundryIQService.js   ← agent create/reuse + IQ MCP tool
│       │   ├── agentRunner.js        ← thread → run → stream → parse JSON
│       │   └── prompts.js            ← phase prompt builders
│       └── utils/
│           ├── jsonRepair.js         ← truncated JSON repair
│           └── sse.js                ← SSE helpers
│
└── client/
    └── src/
        ├── constants/                ← PHASES, TABS, SAMPLES
        ├── hooks/useAgent.js         ← state + SSE lifecycle
        ├── services/agentApi.js      ← fetch + SSE parser
        ├── utils/styles.js           ← badge/color helpers
        ├── styles/globals.css        ← design tokens (Azure blue theme)
        ├── pages/
        │   ├── AnalyzePage.jsx       ← input + live Foundry IQ status badge
        │   └── ResultsPage.jsx       ← pipeline view + results tabs
        └── components/
            ├── layout/Header.jsx
            ├── agent/
            │   ├── AgentPipeline.jsx
            │   ├── PhaseCard.jsx
            │   └── ThinkingPanel.jsx  ← highlights [Foundry IQ] tool calls
            └── results/
                ├── ResultsTabs.jsx
                └── tabs/             ← Overview, Tasks, Timeline, Architecture, Plan
```

### Agent Flow

```
POST /api/analyze
    │
    ├─ Phase 1: Parse       → new thread → run agent → stream text → parse JSON
    ├─ Phase 2: Tasks        (uses Phase 1 output as context)
    ├─ Phase 3: Timeline     (uses Phase 1 + 2 output)
    ├─ Phase 4: Architecture (uses Phase 1 output)
    └─ Phase 5: Plan         (uses all outputs)
         │
         └─ Each phase: if Foundry IQ configured →
                agent calls knowledge_base_retrieve →
                grounds answer in knowledge base →
                [Foundry IQ] chunks shown in thinking panel
```

---

## Foundry IQ Integration

| What | How |
|------|-----|
| **SDK** | `@azure/ai-projects` — `AIProjectClient` |
| **Agent** | Created once at startup via `client.agents.createAgent()` |
| **IQ Tool** | `{ type: "mcp", serverLabel: "foundry-iq", serverUrl: <MCP endpoint> }` |
| **Per request** | New thread → message → `threads.runs.stream()` → SSE |
| **Streaming** | `thread.message.delta` events → real-time thinking panel |
| **IQ calls** | `thread.run.step.created/completed` → `[Foundry IQ]` badges in UI |
| **Auth** | `AzureKeyCredential` (API key) or `DefaultAzureCredential` (az login) |

---

## Hackathon Checklist

| Requirement | Implementation |
|-------------|---------------|
| Reads requirements | Phase 1 — NLP parsing via Foundry Agent |
| Breaks work into tasks | Phase 2 — Epics / Stories / Tasks |
| Estimates timelines | Phase 3 — Sprint plan, velocity, milestones |
| Generates technical architecture | Phase 4 — System design, API, data models |
| Creates project plans | Phase 5 — KPIs, budget, critical path, roadmap |
| **Azure AI Foundry** | `AIProjectClient` + Foundry Agent Service |
| **Foundry IQ** | MCP tool (`knowledge_base_retrieve`) on the agent |
| Reasoning agent | Multi-phase chain with context carry-forward |
| Transparent thinking | Live streaming of agent reasoning per phase |
