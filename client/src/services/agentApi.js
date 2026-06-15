const API_BASE = "/api";

/**
 * Streams the agent analysis via SSE.
 * Calls the appropriate callback for each event type.
 *
 * @param {string}   requirements
 * @param {object}   handlers      - { onStart, onPhaseStart, onThinking, onPhaseComplete, onComplete, onError }
 * @param {AbortSignal} signal
 */
export async function streamAnalysis(requirements, handlers, signal) {
  const res = await fetch(`${API_BASE}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ requirements }),
    signal,
  });

  if (!res.ok) {
    throw new Error(`Server returned ${res.status}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop(); // keep incomplete line

    let currentEvent = null;
    for (const line of lines) {
      if (line.startsWith("event: ")) {
        currentEvent = line.slice(7).trim();
      } else if (line.startsWith("data: ") && currentEvent) {
        try {
          const data = JSON.parse(line.slice(6));
          dispatchEvent(currentEvent, data, handlers);
        } catch {
          // malformed SSE data — skip
        }
        currentEvent = null;
      }
    }
  }
}

function dispatchEvent(event, data, handlers) {
  switch (event) {
    case "start":           handlers.onStart?.(data);         break;
    case "phase_start":     handlers.onPhaseStart?.(data);    break;
    case "thinking":        handlers.onThinking?.(data);      break;
    case "phase_complete":  handlers.onPhaseComplete?.(data); break;
    case "complete":        handlers.onComplete?.(data);      break;
    case "error":           handlers.onError?.(data);         break;
  }
}

export async function checkHealth() {
  const res = await fetch(`${API_BASE}/health`);
  return res.json();
}
