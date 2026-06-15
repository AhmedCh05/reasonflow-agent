import { PHASE_BAR_COLORS, riskColor } from "../../../utils/styles.js";

function parseWeekRange(str = "") {
  const m = str.match(/(\d+)[-–](\d+)/);
  if (m) return [parseInt(m[1]), parseInt(m[2])];
  const m2 = str.match(/(\d+)/);
  if (m2) return [parseInt(m2[1]), parseInt(m2[1])];
  return [1, 2];
}

function GanttChart({ phases, totalWeeks }) {
  if (!phases?.length) return null;
  const weeks = Array.from({ length: totalWeeks || 12 }, (_, i) => i + 1);

  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth: "500px" }}>
        {/* Week header */}
        <div className="flex mb-2" style={{ paddingLeft: "160px" }}>
          {weeks.map((w) => (
            <div
              key={w}
              className="flex-1 text-center text-xs"
              style={{ color: "#475569", fontFamily: "JetBrains Mono", minWidth: "32px" }}
            >
              W{w}
            </div>
          ))}
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {phases.map((phase, i) => {
            const [start, end] = parseWeekRange(phase.weeks);
            const color = PHASE_BAR_COLORS[i % PHASE_BAR_COLORS.length];
            const leftPct  = ((start - 1) / weeks.length) * 100;
            const widthPct = ((end - start + 1) / weeks.length) * 100;

            return (
              <div key={i} className="flex items-center gap-2">
                <div className="text-xs text-right flex-shrink-0" style={{ width: "152px", color: "#94A3B8" }}>
                  {phase.name}
                </div>
                <div className="flex-1 relative h-7 rounded" style={{ background: "#1A2540" }}>
                  <div
                    className="absolute top-1 bottom-1 rounded gantt-bar"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      background: `linear-gradient(90deg, ${color}cc, ${color}88)`,
                      border: `1px solid ${color}44`,
                      fontSize: "10px",
                      minWidth: "30px",
                    }}
                  >
                    {phase.milestone && phase.milestone.length < 20 ? phase.milestone : ""}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function TimelineTab({ data }) {
  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Weeks", value: data.totalWeeks,                           icon: "📅", color: "#6366F1" },
          { label: "Sprints",     value: data.totalSprints,                         icon: "🏃", color: "#10B981" },
          { label: "Team Size",   value: data.teamSize,                             icon: "👥", color: "#F59E0B" },
          { label: "Velocity",    value: `${data.velocityPointsPerSprint} pts/sprint`, icon: "⚡", color: "#EC4899" },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
            <div className="text-xl mb-2">{s.icon}</div>
            <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color: "#64748B" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Gantt */}
      <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
        <div className="section-label mb-4">Sprint Timeline</div>
        <GanttChart phases={data.phases} totalWeeks={data.totalWeeks} />
      </div>

      {/* Phase details */}
      <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
        <div className="section-label mb-4">Phase Details</div>
        <div className="space-y-4">
          {data.phases?.map((phase, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: PHASE_BAR_COLORS[i % PHASE_BAR_COLORS.length] }}
                >
                  {i + 1}
                </div>
                {i < data.phases.length - 1 && (
                  <div className="w-0.5 flex-1 mt-2" style={{ background: "#1A2540" }} />
                )}
              </div>
              <div className="flex-1 pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-white">{phase.name}</h3>
                  <span className="sprint-chip">{phase.weeks}</span>
                </div>
                <p className="text-sm mb-3" style={{ color: "#6366F1" }}>🎯 {phase.milestone}</p>
                <div className="flex flex-wrap gap-2">
                  {phase.deliverables?.map((d, j) => (
                    <span
                      key={j}
                      className="text-xs px-2 py-1 rounded"
                      style={{ background: "rgba(255,255,255,0.04)", color: "#94A3B8", border: "1px solid #1A2540" }}
                    >
                      ✓ {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      {data.milestones?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-4">Key Milestones</div>
          <div className="grid sm:grid-cols-2 gap-3">
            {data.milestones.map((m, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.1)" }}
              >
                <span className="sprint-chip flex-shrink-0">W{m.week}</span>
                <div>
                  <div className="text-sm font-medium text-white">{m.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: "#64748B" }}>{m.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Team roles */}
      {data.teamRoles?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-4">Team Composition</div>
          <div className="grid sm:grid-cols-2 gap-3">
            {data.teamRoles.map((r, i) => (
              <div key={i} className="p-4 rounded-lg" style={{ background: "rgba(0,0,0,0.2)", border: "1px solid #1A2540" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-white">{r.role}</span>
                  <span className="sprint-chip">×{r.count}</span>
                </div>
                <ul className="space-y-1">
                  {r.responsibilities?.map((resp, j) => (
                    <li key={j} className="text-xs flex items-start gap-1.5" style={{ color: "#64748B" }}>
                      <span className="text-indigo-400 flex-shrink-0">·</span>{resp}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Risk register */}
      {data.risks?.length > 0 && (
        <div
          className="p-5 rounded-xl"
          style={{ background: "rgba(239,68,68,0.03)", border: "1px solid rgba(239,68,68,0.1)" }}
        >
          <div className="section-label mb-4" style={{ color: "#DC2626" }}>Risk Register</div>
          <div className="space-y-3">
            {data.risks.map((risk, i) => (
              <div
                key={i}
                className="p-4 rounded-lg"
                style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(239,68,68,0.08)" }}
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <span className="text-sm font-medium text-white">{risk.risk}</span>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <span style={{ color: riskColor(risk.probability) }} className="text-xs font-mono">
                      P:{risk.probability}
                    </span>
                    <span style={{ color: riskColor(risk.impact) }} className="text-xs font-mono">
                      I:{risk.impact}
                    </span>
                  </div>
                </div>
                <p className="text-xs" style={{ color: "#64748B" }}>🛡 {risk.mitigation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
