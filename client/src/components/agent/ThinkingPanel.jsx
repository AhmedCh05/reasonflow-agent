/**
 * ThinkingPanel — renders the agent's live reasoning stream.
 *
 * Foundry IQ tool calls are detected by the "[Foundry IQ]" prefix
 * injected by agentRunner and styled differently.
 */

const IQ_PREFIX = "[Foundry IQ]";

function ThinkingLine({ line }) {
  if (line.startsWith(IQ_PREFIX)) {
    return (
      <span className="block" style={{ color: "#50E6FF", fontStyle: "italic" }}>
        {line}
      </span>
    );
  }
  return <span className="block">{line}</span>;
}

export default function ThinkingPanel({ thinking, isLive }) {
  if (!thinking) return null;

  const preview = thinking.slice(-1000);
  const lines   = preview.split("\n");

  return (
    <div
      className="mt-3 p-3 rounded-lg overflow-y-auto max-h-44"
      style={{ background: "rgba(0,0,0,0.35)", border: "1px solid #1A2540" }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        {isLive && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#0078D4" }} />}
        <span className="text-xs font-medium font-mono" style={{ color: "#64748B" }}>
          {isLive ? "agent reasoning..." : "thought process"}
        </span>
        {isLive && (
          <span
            className="ml-auto text-xs px-1.5 py-0.5 rounded font-mono"
            style={{ background: "rgba(0,120,212,0.1)", color: "#50E6FF", border: "1px solid rgba(0,120,212,0.2)" }}
          >
            Foundry Agent
          </span>
        )}
      </div>

      {/* Content */}
      <div className="thinking-text">
        {lines.map((line, i) => (
          <ThinkingLine key={i} line={line} />
        ))}
      </div>
    </div>
  );
}
