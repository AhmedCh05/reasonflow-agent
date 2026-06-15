import { useState } from "react";
import ThinkingPanel from "./ThinkingPanel.jsx";

export default function PhaseCard({ phase, state }) {
  const [expanded, setExpanded] = useState(false);
  const status = state?.status ?? "pending";
  const isDone = status === "done";
  const isRunning = status === "running";

  return (
    <div
      className={`phase-card p-4 transition-all duration-300 ${isRunning ? "active" : ""} ${isDone ? "done" : ""}`}
      style={{
        borderColor: isRunning ? phase.color : isDone ? "#10B981" : "#1A2540",
        boxShadow: isRunning
          ? `0 0 20px ${phase.color}22`
          : isDone
          ? "0 0 12px rgba(16,185,129,0.1)"
          : "none",
      }}
    >
      {/* Header row */}
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-base"
          style={{
            background: isDone
              ? "rgba(16,185,129,0.15)"
              : isRunning
              ? `${phase.color}22`
              : "rgba(255,255,255,0.04)",
            border: `1px solid ${
              isDone ? "rgba(16,185,129,0.3)" : isRunning ? `${phase.color}44` : "#1A2540"
            }`,
          }}
        >
          {isDone ? "✅" : isRunning ? (
            <span className="text-sm animate-spin">⚙️</span>
          ) : (
            phase.icon
          )}
        </div>

        {/* Label + status badge */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="text-sm font-semibold"
              style={{ color: isDone ? "#E2E8F0" : isRunning ? "white" : "#64748B" }}
            >
              {phase.label}
            </span>
            {isRunning && (
              <span
                className="text-xs px-2 py-0.5 rounded-full animate-pulse"
                style={{
                  background: `${phase.color}22`,
                  color: phase.color,
                  border: `1px solid ${phase.color}44`,
                }}
              >
                Running
              </span>
            )}
            {isDone && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(16,185,129,0.1)",
                  color: "#34D399",
                  border: "1px solid rgba(16,185,129,0.2)",
                }}
              >
                Complete
              </span>
            )}
          </div>
        </div>

        {/* Toggle thinking (done phases) */}
        {isDone && state?.thinking && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="text-xs px-2 py-1 rounded-lg transition-all"
            style={{
              color: "#64748B",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid #1A2540",
            }}
          >
            {expanded ? "Hide" : "Show"} Thinking
          </button>
        )}
      </div>

      {/* Live thinking while running */}
      {isRunning && <ThinkingPanel thinking={state?.thinking} isLive />}

      {/* Expanded thinking for completed phases */}
      {isDone && expanded && <ThinkingPanel thinking={state?.thinking} isLive={false} />}
    </div>
  );
}
