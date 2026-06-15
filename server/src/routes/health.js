import { Router } from "express";
import { config } from "../config/env.js";

const router = Router();

router.get("/health", (req, res) => {
  const agent = req.app.locals.foundryAgent;
  res.json({
    status: agent ? "ok" : "starting",
    agent: agent ? { id: agent.id, name: agent.name } : null,
    foundryIQ: config.useFoundryIQ,
    deployment: config.deploymentName,
    timestamp: new Date().toISOString(),
  });
});

export default router;
