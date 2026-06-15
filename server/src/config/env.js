import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 3001,

  // ── Azure AI Foundry Project ──────────────────────────────────────────────
  // e.g. https://<resource>.services.ai.azure.com/api/projects/<project>
  projectEndpoint: process.env.AZURE_FOUNDRY_PROJECT_ENDPOINT,

  // API key auth — used when set; otherwise falls back to DefaultAzureCredential
  apiKey: process.env.AZURE_FOUNDRY_API_KEY,

  // Model deployment name inside your Foundry project
  deploymentName: process.env.AZURE_OPENAI_DEPLOYMENT || "gpt-4o",

  // ── Foundry IQ ───────────────────────────────────────────────────────────
  // MCP endpoint for your knowledge base
  // e.g. https://<search>.search.windows.net/knowledgebases/<kb>/mcp
  iqMcpEndpoint: process.env.FOUNDRY_IQ_MCP_ENDPOINT,

  // Name of the project connection that bridges the agent to Foundry IQ
  iqConnectionName: process.env.FOUNDRY_IQ_CONNECTION_NAME || "reasonflow-kb-connection",

  // Whether Foundry IQ is configured (controls whether the agent gets the MCP tool)
  get useFoundryIQ() {
    return Boolean(this.iqMcpEndpoint);
  },

  maxTokens: 4096,
};

if (!config.projectEndpoint) {
  console.error(`
❌  AZURE_FOUNDRY_PROJECT_ENDPOINT is not set.
    Copy server/.env.example → server/.env and fill in your values.
    See README.md for step-by-step instructions.
  `);
  process.exit(1);
}
