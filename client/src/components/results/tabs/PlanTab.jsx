const BUDGET_COLORS = ["#6366F1", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6"];

export default function PlanTab({ data }) {
  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Executive summary */}
      <div
        className="p-6 rounded-2xl"
        style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))", border: "1px solid rgba(99,102,241,0.2)" }}
      >
        <div className="section-label mb-3">Executive Summary</div>
        <p className="text-base leading-relaxed" style={{ color: "#CBD5E1" }}>{data.executiveSummary}</p>
      </div>

      {/* KPIs */}
      {data.successMetrics?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-4">Success Metrics (KPIs)</div>
          <div className="grid sm:grid-cols-2 gap-3">
            {data.successMetrics.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-xl"
                style={{ background: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.1)" }}
              >
                <div className="text-sm font-semibold text-white mb-1">{m.metric}</div>
                <div className="text-lg font-bold mb-1" style={{ color: "#34D399" }}>{m.target}</div>
                <div className="text-xs" style={{ color: "#64748B" }}>📏 {m.measurement}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Budget */}
      {data.budgetBreakdown?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-4">Budget Breakdown</div>
          <div className="space-y-3">
            {data.budgetBreakdown.map((b, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm" style={{ color: "#E2E8F0" }}>{b.category}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: "#64748B" }}>{b.notes}</span>
                    <span className="text-sm font-bold" style={{ color: BUDGET_COLORS[i % BUDGET_COLORS.length] }}>
                      {b.percentage}%
                    </span>
                  </div>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "#1A2540" }}>
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${b.percentage}%`, background: BUDGET_COLORS[i % BUDGET_COLORS.length] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Critical path */}
        {data.criticalPath?.length > 0 && (
          <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
            <div className="section-label mb-4">Critical Path</div>
            <div className="space-y-2">
              {data.criticalPath.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(99,102,241,0.2)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.3)" }}
                  >
                    {i + 1}
                  </div>
                  <p className="text-sm" style={{ color: "#94A3B8" }}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick wins */}
        {data.quickWins?.length > 0 && (
          <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
            <div className="section-label mb-4">Quick Wins (Sprint 1)</div>
            <div className="space-y-2">
              {data.quickWins.map((win, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 p-2 rounded-lg"
                  style={{ background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.1)" }}
                >
                  <span className="text-green-400 flex-shrink-0">⚡</span>
                  <p className="text-sm" style={{ color: "#94A3B8" }}>{win}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Post-launch roadmap */}
      {data.postLaunchRoadmap?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-4">Post-Launch Roadmap</div>
          <div className="grid sm:grid-cols-3 gap-4">
            {data.postLaunchRoadmap.map((phase, i) => (
              <div key={i} className="p-4 rounded-xl" style={{ background: "rgba(0,0,0,0.2)", border: "1px solid #1A2540" }}>
                <div className="sprint-chip mb-2">{phase.timeframe}</div>
                <div className="text-sm font-semibold text-white mb-3">{phase.phase}</div>
                <ul className="space-y-1">
                  {phase.features?.map((f, j) => (
                    <li key={j} className="text-xs flex items-start gap-1.5" style={{ color: "#64748B" }}>
                      <span className="text-indigo-400 flex-shrink-0">+</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical debt */}
      {data.technicalDebt?.length > 0 && (
        <div
          className="p-5 rounded-xl"
          style={{ background: "rgba(245,158,11,0.04)", border: "1px solid rgba(245,158,11,0.12)" }}
        >
          <div className="section-label mb-3" style={{ color: "#D97706" }}>⚠ Potential Technical Debt</div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {data.technicalDebt.map((d, i) => (
              <li key={i} className="text-sm flex items-start gap-2" style={{ color: "#FCD34D" }}>
                <span className="flex-shrink-0">·</span>{d}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Next steps */}
      {data.recommendedNextSteps?.length > 0 && (
        <div
          className="p-5 rounded-xl"
          style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.15)" }}
        >
          <div className="section-label mb-4" style={{ color: "#818CF8" }}>🚀 Recommended Next Steps</div>
          <div className="space-y-2">
            {data.recommendedNextSteps.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.08)" }}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(99,102,241,0.2)", color: "#818CF8" }}
                >
                  {i + 1}
                </span>
                <p className="text-sm font-medium" style={{ color: "#E2E8F0" }}>{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
