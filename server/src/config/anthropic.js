import Anthropic from "@anthropic-ai/sdk";
import { config } from "./env.js";

export const anthropic = new Anthropic({ apiKey: config.anthropicApiKey });
