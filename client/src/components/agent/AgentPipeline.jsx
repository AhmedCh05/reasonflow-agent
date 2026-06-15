import { PHASES } from "../../constants/index.js";
import PhaseCard from "./PhaseCard.jsx";

export default function AgentPipeline({ phaseStates, status }) {
  const doneCount = Object.values(phaseStates).filter((p) => p.status === "done").length;
  const progress = Math.round((doneCount / PHASES.length) * 100);

  return (
    <div className="pt-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            {status === "done" ? "✅ Analysis Complete" : "🤖 Agent Reasoning..."}
          </h2>
          <p className="text-xs mt-1" style={{ color: "#64748B" }}>
            {status === "done"
              ? `All ${PHASES.length} phases completed`
              : `Processing phase ${Math.min(doneCount + 1, PHASES.length)} of ${PHASES.length}`}
          </p>
        </div>
        <span
          className="text-2xl font-bold"
          style={{ color: status === "done" ? "#10B981" : "#6366F1" }}
        >
          {progress}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full mb-6 overflow-hidden" style={{ background: "#1A2540" }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${progress}%`,
            background:
              status === "done"
                ? "linear-gradient(90deg, #10B981, #34D399)"
                : "linear-gradient(90deg, #6366F1, #818CF8)",
          }}
        />
      </div>

      {/* Phase cards */}
      <div className="space-y-3">
        {PHASES.map((phase) => (
          <PhaseCard key={phase.id} phase={phase} state={phaseStates[phase.id]} />
        ))}
      </div>
    </div>
  );
}
