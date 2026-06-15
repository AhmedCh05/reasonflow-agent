/**
 * Foundry IQ Service
 * ──────────────────
 * Manages the Foundry Agent lifecycle:
 *   - Creates a persistent agent with the correct model + instructions
 *   - Attaches the Foundry IQ MCP tool (knowledge_base_retrieve) when configured
 *
 * The agent is created once at startup and reused across all requests.
 * Each request gets its own thread (in agentRunner.js).
 *
 * SDK reference: @azure/ai-projects AIProjectClient
 * https://www.npmjs.com/package/@azure/ai-projects
 */

import { config } from "../config/env.js";
import { getProjectClient } from "../config/foundry.js";

const AGENT_NAME = "reasonflow-reasoning-agent-v1";

/**
 * Build the tool list for the agent.
 * If Foundry IQ is configured, attach the MCP tool that exposes
 * the knowledge_base_retrieve function.
 */
function buildTools() {
  if (!config.useFoundryIQ) return [];

  return [
    {
      type: "mcp",
      serverLabel: "foundry-iq",
      serverUrl: config.iqMcpEndpoint,
      requireApproval: "never",
      allowedTools: ["knowledge_base_retrieve"],
    },
  ];
}

/**
 * Build system instructions — extended when Foundry IQ is available.
 */
function buildInstructions() {
  const base = `You are ReasonFlow, an expert software engineering AI agent.
Your role is to analyze project requirements and produce structured plans.

IMPORTANT OUTPUT RULES:
- When asked to produce a JSON object, output ONLY the JSON — no markdown fences, no prose before or after.
- Think step by step before answering.
- Be specific, realistic, and thorough.`;

  if (!config.useFoundryIQ) return base;

  return `${base}

KNOWLEDGE BASE:
- You have access to a knowledge base via the knowledge_base_retrieve tool.
- Before answering any question, call knowledge_base_retrieve to ground your response.
- Cite retrieved sources where relevant.
- If the knowledge base has no relevant content, proceed with your training knowledge.`;
}

/**
 * Try to find an existing agent by listing all agents and matching by name.
 * Returns the agent object if found, otherwise null.
 */
async function findExistingAgent(client) {
  try {
    const list = await client.agents.listAgents();
    const agents = list?.data ?? [];
    return agents.find((a) => a.name === AGENT_NAME) ?? null;
  } catch {
    return null;
  }
}

/**
 * Creates or retrieves the Foundry agent with Foundry IQ tools attached.
 * Returns the agent object.
 */
export async function initFoundryAgent() {
  const client = getProjectClient();

  // Check if agent already exists (avoids creating duplicates on hot reload)
  const existing = await findExistingAgent(client);
  if (existing) {
    console.log(`🤖  Reusing Foundry agent: ${existing.name} (${existing.id})`);
    return existing;
  }

  console.log(`🤖  Creating Foundry agent: ${AGENT_NAME}...`);

  const agent = await client.agents.createAgent({
    name: AGENT_NAME,
    model: config.deploymentName,
    instructions: buildInstructions(),
    tools: buildTools(),
  });

  console.log(`✅  Agent created: ${agent.id}`);
  return agent;
}
