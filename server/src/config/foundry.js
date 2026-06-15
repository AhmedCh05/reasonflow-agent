/**
 * Azure AI Foundry client bootstrap.
 *
 * Auth priority:
 *   1. AZURE_FOUNDRY_API_KEY      → AzureKeyCredential  (easiest for hackathons)
 *   2. (no key set)               → DefaultAzureCredential  (az login / managed identity)
 */

import { AIProjectClient } from "@azure/ai-projects";
import { DefaultAzureCredential, AzureKeyCredential } from "@azure/identity";
import { config } from "./env.js";

let _client = null;

export function getProjectClient() {
  if (_client) return _client;

  const credential = config.apiKey
    ? new AzureKeyCredential(config.apiKey)
    : new DefaultAzureCredential();

  console.log(`🔵  Azure AI Foundry → ${config.projectEndpoint}`);
  console.log(`🔑  Auth: ${config.apiKey ? "API key" : "DefaultAzureCredential (az login)"}`);

  _client = new AIProjectClient(config.projectEndpoint, credential);
  return _client;
}
