import { config } from "./src/config/env.js";
import app from "./src/app.js";
import { initFoundryAgent } from "./src/services/foundryIQService.js";

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`\n🚀  ReasonFlow server → http://localhost:${PORT}`);
  console.log(`    POST /api/analyze   — run the 5-phase reasoning agent`);
  console.log(`    GET  /api/health    — service status\n`);
});

initFoundryAgent()
  .then((agent) => {
    app.locals.foundryAgent = agent;
    console.log(`\nFoundry agent ready → ${agent.name} (${agent.id})`);
    console.log(`    Foundry IQ: ${config.useFoundryIQ ? "enabled ✨" : "disabled (no FOUNDRY-IQ_MCP_ENDPOINT)"}\n`);
  })
  .catch((err) => {
    console.error("Failed to initialise Foundry agent:", err.message);
    console.error("    Check your .env configuration and Azure credentials.\n");
    // Keep server running so you can see health endpoint errors
  });


process.on("SIGTERM", () => server.close(() => process.exit(0)));
process.on("SIGINT",  () => server.close(() => process.exit(0)));
