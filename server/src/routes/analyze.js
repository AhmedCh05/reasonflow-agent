import { Router } from "express";
import { createSseStream } from "../utils/sse.js";
import { runPhase } from "../services/agentRunner.js";
import { prompts } from "../services/prompts.js";

const router = Router();

/**
 * POST /api/analyze
 *
 * Accepts { requirements: string } and streams 5 agent phases via SSE.
 * The Foundry agent (with optional Foundry IQ tool) is passed in via
 * req.app.locals.foundryAgent, set at server startup in index.js.
 */
router.post("/analyze", async (req, res) => {
  const { requirements } = req.body;
  if (!requirements?.trim()) {
    return res.status(400).json({ error: "requirements field is required" });
  }

  const agent = req.app.locals.foundryAgent;
  if (!agent) {
    return res.status(503).json({ error: "Foundry agent not yet initialised — try again in a moment" });
  }

  const send = createSseStream(res);

  try {
    send("start", { message: "ReasonFlow agent initialised", totalPhases: 5 });

    const parsedReq    = await runPhase("parse",        prompts.parse(requirements),                              send, agent);
    const tasks        = await runPhase("tasks",        prompts.tasks(requirements, parsedReq),                   send, agent);
    const timeline     = await runPhase("timeline",     prompts.timeline(requirements, parsedReq, tasks),         send, agent);
    const architecture = await runPhase("architecture", prompts.architecture(requirements, parsedReq),            send, agent);
    const projectPlan  = await runPhase("plan",         prompts.plan(parsedReq, tasks, timeline, architecture),   send, agent);

    send("complete", {
      results: { parsedReq, tasks, timeline, architecture, projectPlan },
    });
  } catch (err) {
    console.error("[/api/analyze]", err);
    send("error", { message: err.message });
  }

  res.end();
});

export default router;
