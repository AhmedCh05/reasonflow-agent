/**
 * Phase prompt builders for the ReasonFlow Reasoning Agent.
 *
 * The Foundry agent's system instructions (in foundryIQService.js) establish
 * the reasoning persona and Foundry IQ grounding behaviour.
 * These user prompts define the specific task for each phase and the
 * exact JSON schema to return.
 *
 * Important: end every prompt with the schema reminder so the agent
 * always outputs clean JSON as the last thing in its response.
 */

export const prompts = {
  // ── Phase 1: Parse Requirements ──────────────────────────────────────────
  parse: (requirements) => `
Analyze the following project requirements. Extract all key information.

If you have access to a knowledge base, retrieve relevant context first.

REQUIREMENTS:
${requirements}

Think through this carefully: What is the core problem? Who are the users?
What are the explicit and implicit constraints? What assumptions must be made?

Output ONLY this JSON object — no explanation, no markdown:
{
  "projectName": "concise name",
  "summary": "2-sentence executive summary",
  "goals": ["goal1", "goal2", "goal3"],
  "userTypes": ["type1", "type2"],
  "constraints": ["constraint1", "constraint2"],
  "assumptions": ["assumption1", "assumption2"],
  "complexity": "Low | Medium | High | Very High",
  "domain": "e.g. SaaS, Mobile App, Platform, API, Healthcare, FinTech, DevTool"
}`,

  // ── Phase 2: Task Decomposition ──────────────────────────────────────────
  tasks: (requirements, parsed) => `
You are decomposing this project into Epics, User Stories, and Engineering Tasks.

PROJECT CONTEXT:
${JSON.stringify(parsed, null, 2)}

ORIGINAL REQUIREMENTS:
${requirements}

Rules:
- 3–4 epics, ordered by priority (P0 first)
- Each epic has 2–3 user stories
- Each story has 2–3 concrete engineering tasks
- Story points use Fibonacci scale: 1, 2, 3, 5, 8, 13
- skillRequired is one of: Frontend, Backend, DevOps, Design, QA
- totalStoryPoints and totalHours must be the correct sums

Output ONLY this JSON — no markdown:
{
  "epics": [
    {
      "id": "E1",
      "title": "string",
      "description": "what this delivers to users",
      "priority": "P0 | P1 | P2",
      "stories": [
        {
          "id": "E1-S1",
          "title": "string",
          "asA": "user type",
          "iWant": "capability",
          "soThat": "business value",
          "storyPoints": 5,
          "tasks": [
            {
              "id": "E1-S1-T1",
              "title": "engineering task",
              "hours": 8,
              "skillRequired": "Backend"
            }
          ]
        }
      ]
    }
  ],
  "totalStoryPoints": 0,
  "totalHours": 0
}`,

  // ── Phase 3: Timeline Estimation ─────────────────────────────────────────
  timeline: (requirements, parsed, tasks) => `
Create a realistic sprint plan and project timeline.

PROJECT: ${parsed.projectName}
COMPLEXITY: ${parsed.complexity}
TOTAL STORY POINTS: ${tasks.totalStoryPoints}
TOTAL HOURS: ${tasks.totalHours}
EPICS: ${tasks.epics?.map(e => `${e.id} – ${e.title} (${e.priority})`).join(", ")}

Use 2-week sprints. Size the team based on complexity.
Identify the top 3–4 project risks with concrete mitigations.

Output ONLY this JSON — no markdown:
{
  "teamSize": 5,
  "sprintDurationWeeks": 2,
  "velocityPointsPerSprint": 24,
  "totalSprints": 6,
  "totalWeeks": 12,
  "phases": [
    {
      "name": "phase name",
      "weeks": "Week 1–4",
      "epicIds": ["E1", "E2"],
      "milestone": "what is delivered",
      "deliverables": ["deliverable1", "deliverable2"]
    }
  ],
  "milestones": [
    { "week": 4, "name": "milestone name", "description": "what is achieved" }
  ],
  "risks": [
    {
      "risk": "specific risk description",
      "probability": "High | Medium | Low",
      "impact": "High | Medium | Low",
      "mitigation": "concrete mitigation action"
    }
  ],
  "teamRoles": [
    { "role": "role title", "count": 2, "responsibilities": ["resp1", "resp2"] }
  ]
}`,

  // ── Phase 4: Technical Architecture ──────────────────────────────────────
  architecture: (requirements, parsed) => `
Design a production-ready technical architecture for this project.

PROJECT: ${parsed.projectName}
DOMAIN: ${parsed.domain}
COMPLEXITY: ${parsed.complexity}
GOALS: ${parsed.goals?.join(", ")}

REQUIREMENTS:
${requirements}

Choose specific, battle-tested technologies. Prefer Azure services where relevant
(this is running on Azure AI Foundry). Include security and scalability.

Output ONLY this JSON — no markdown:
{
  "architecturePattern": "e.g. Microservices | Event-Driven | Serverless | Modular Monolith",
  "systemComponents": [
    {
      "name": "component name",
      "type": "Frontend | Backend | Database | Cache | Queue | Gateway | Service",
      "technology": "specific tech e.g. Next.js, Azure Functions, Cosmos DB",
      "responsibility": "what it does",
      "scalingStrategy": "how it scales"
    }
  ],
  "techStack": {
    "frontend": ["Next.js", "Tailwind CSS"],
    "backend": ["Node.js", "Express"],
    "database": ["PostgreSQL"],
    "infrastructure": ["Azure Container Apps"],
    "devops": ["Azure DevOps", "Docker"],
    "monitoring": ["Azure Monitor"]
  },
  "apiDesign": {
    "style": "REST | GraphQL | gRPC",
    "authentication": "MSAL | JWT | OAuth2 | API Key",
    "endpoints": [
      { "method": "GET", "path": "/api/resource", "description": "purpose" }
    ]
  },
  "dataModels": [
    {
      "entity": "EntityName",
      "fields": [
        { "name": "fieldName", "type": "string | number | boolean | date | uuid", "description": "purpose" }
      ]
    }
  ],
  "securityConsiderations": ["consideration1", "consideration2"],
  "scalabilityNotes": "how the system handles growth",
  "deploymentStrategy": "specific deployment approach e.g. Azure Container Apps + GitHub Actions"
}`,

  // ── Phase 5: Executive Project Plan ──────────────────────────────────────
  plan: (parsed, tasks, timeline, arch) => `
Synthesize everything into a final executive project plan.

PROJECT: ${parsed.projectName}
DOMAIN: ${parsed.domain}
COMPLEXITY: ${parsed.complexity}
TIMELINE: ${timeline.totalWeeks} weeks across ${timeline.totalSprints} sprints
TEAM: ${timeline.teamSize} people
ARCHITECTURE: ${arch.architecturePattern}
STORY POINTS: ${tasks.totalStoryPoints}  |  HOURS: ${tasks.totalHours}

Create a compelling, realistic plan that a CTO could present to leadership.
Budget percentages must sum to 100.

Output ONLY this JSON — no markdown:
{
  "executiveSummary": "3–4 sentence summary for non-technical stakeholders",
  "successMetrics": [
    { "metric": "KPI name", "target": "specific measurable value", "measurement": "how to track" }
  ],
  "budgetBreakdown": [
    { "category": "category name", "percentage": 35, "notes": "what this covers" }
  ],
  "criticalPath": ["Step 1: description", "Step 2: description", "Step 3: description"],
  "quickWins": ["deliverable in sprint 1 that shows momentum", "another quick win"],
  "technicalDebt": ["area that may accumulate debt", "another area"],
  "postLaunchRoadmap": [
    { "phase": "phase name", "timeframe": "Month 1–3", "features": ["feature1", "feature2"] }
  ],
  "recommendedNextSteps": ["immediate action 1", "action 2", "action 3"]
}`,
};
