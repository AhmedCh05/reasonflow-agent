/**
 * Agent Runner
 * ────────────
 * Executes one reasoning phase using the Foundry Agent Service.
 *
 * Flow per phase:
 *   1. Create a new thread
 *   2. Post the phase prompt as a user message
 *   3. Create + poll a run, streaming events to the client
 *   4. Collect final text, parse JSON, emit phase_complete
 *
 * The @azure/ai-projects SDK streams events as AsyncIterable<AgentStreamEvent>.
 * Each event has: event (string), data (object)
 *
 * Key event types we handle:
 *   - "thread.message.delta"      → text chunk from the model
 *   - "thread.run.step.created"   → new step (tool_call or message_creation)
 *   - "thread.run.step.completed" → step finished (tool output available)
 *   - "thread.run.completed"      → run finished
 *   - "thread.run.failed"         → run errored
 */

import { getProjectClient } from "../config/foundry.js";
import { safeParseJson } from "../utils/jsonRepair.js";
import { config } from "../config/env.js";

export async function runPhase(phaseName, userPrompt, send, agent) {
  send("phase_start", { phase: phaseName });

  const client = getProjectClient();

  // ── 1. Thread + message ───────────────────────────────────────────────────
  const thread = await client.agents.threads.create();

  await client.agents.threads.messages.create(thread.id, {
    role: "user",
    content: userPrompt,
  });

  // ── 2. Stream the run ─────────────────────────────────────────────────────
  let fullText = "";

  try {
    const streamResponse = client.agents.threads.runs.stream(thread.id, {
      assistantId: agent.id,         // SDK uses assistantId, not agentId
      maxCompletionTokens: config.maxTokens,
    });

    for await (const event of streamResponse) {
      const { event: eventType, data } = event;

      switch (eventType) {
        // ── Text delta from the model ───────────────────────────────────────
        case "thread.message.delta": {
          const deltaContent = data?.delta?.content ?? [];
          for (const block of deltaContent) {
            if (block.type === "text") {
              const chunk = block.text?.value ?? "";
              if (chunk) {
                fullText += chunk;
                send("thinking", { phase: phaseName, chunk });
              }
            }
          }
          break;
        }

        // ── New run step (tool call or message) ─────────────────────────────
        case "thread.run.step.created": {
          const stepType = data?.type;
          if (stepType === "tool_calls") {
            const toolName = data?.step_details?.tool_calls?.[0]?.function?.name
              ?? "knowledge_base_retrieve";
            send("thinking", {
              phase: phaseName,
              chunk: `\n[Foundry IQ] → Calling ${toolName}...\n`,
            });
          }
          break;
        }

        // ── Tool call completed ─────────────────────────────────────────────
        case "thread.run.step.completed": {
          if (data?.type === "tool_calls") {
            const toolOutput = data?.step_details?.tool_calls?.[0]?.function?.output ?? "";
            if (toolOutput) {
              const preview = toolOutput.length > 280
                ? toolOutput.slice(0, 280) + "…"
                : toolOutput;
              send("thinking", {
                phase: phaseName,
                chunk: `\n[Foundry IQ] ✓ Retrieved: ${preview}\n\n`,
              });
            }
          }
          break;
        }

        // ── Run finished ────────────────────────────────────────────────────
        case "thread.run.completed": {
          // fullText already populated by message.delta events above.
          // Fallback in case streaming missed some chunks:
          if (!fullText) {
            const msgs = await client.agents.threads.messages.list(thread.id);
            const last = msgs.data?.find((m) => m.role === "assistant");
            fullText = last?.content?.find((c) => c.type === "text")?.text?.value ?? "";
          }
          break;
        }

        // ── Run failed ──────────────────────────────────────────────────────
        case "thread.run.failed": {
          const errMsg = data?.last_error?.message ?? "Unknown error";
          throw new Error(`Foundry Agent run failed (${phaseName}): ${errMsg}`);
        }
      }
    }
  } catch (err) {
    // Clean up thread before re-throwing
    client.agents.threads.del(thread.id).catch(() => {});
    throw err;
  }

  // ── 3. Parse JSON ─────────────────────────────────────────────────────────
  const jsonRaw = fullText
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .replace(/^[\s\S]*?(?=\{|\[)/, "") // drop any prose before first { or [
    .trim();

  const parsed = safeParseJson(jsonRaw || fullText);

  if (parsed._parseError) {
    console.error(`[${phaseName}] JSON parse failed. Snippet: ${parsed.raw}`);
  }

  // Clean up thread (fire-and-forget)
  client.agents.threads.del(thread.id).catch(() => {});

  send("phase_complete", { phase: phaseName, data: parsed });
  return parsed;
}
