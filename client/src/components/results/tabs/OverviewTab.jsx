export default function OverviewTab({ data, tasks, timeline, arch }) {
  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Hero card */}
      <div
        className="p-6 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))",
          border: "1px solid rgba(99,102,241,0.2)",
        }}
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="section-label mb-2">Project Identified</div>
            <h2 className="text-2xl font-bold text-white mb-2">{data.projectName}</h2>
            <p className="text-sm leading-relaxed" style={{ color: "#94A3B8", maxWidth: "600px" }}>
              {data.summary}
            </p>
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            <div
              className="text-xs px-3 py-1.5 rounded-lg font-mono text-center"
              style={{ background: "rgba(99,102,241,0.1)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.2)" }}
            >
              {data.domain}
            </div>
            <div
              className={`text-xs px-3 py-1.5 rounded-lg font-mono text-center badge ${
                data.complexity === "Very High" ? "p0" : data.complexity === "High" ? "p1" : "p2"
              }`}
            >
              {data.complexity} Complexity
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Story Points", value: tasks?.totalStoryPoints ?? "—", icon: "🎯", color: "#6366F1" },
          { label: "Total Hours",  value: tasks?.totalHours ?? "—",        icon: "⏱️", color: "#10B981" },
          { label: "Timeline",     value: `${timeline?.totalWeeks ?? "—"} weeks`, icon: "📅", color: "#F59E0B" },
          { label: "Team Size",    value: `${timeline?.teamSize ?? "—"} people`,  icon: "👥", color: "#EC4899" },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
            <div className="text-xl mb-2">{s.icon}</div>
            <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color: "#64748B" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Goals */}
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-3">Project Goals</div>
          <ul className="space-y-2">
            {data.goals?.map((g, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#CBD5E1" }}>
                <span className="text-indigo-400 mt-0.5 flex-shrink-0">▸</span>
                {g}
              </li>
            ))}
          </ul>
        </div>

        {/* Users + Constraints */}
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-3">User Types</div>
          <div className="flex flex-wrap gap-2 mb-4">
            {data.userTypes?.map((u, i) => (
              <span
                key={i}
                className="badge"
                style={{ background: "rgba(99,102,241,0.1)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.2)" }}
              >
                👤 {u}
              </span>
            ))}
          </div>
          <div className="section-label mb-3">Constraints</div>
          <ul className="space-y-1">
            {data.constraints?.map((c, i) => (
              <li key={i} className="text-xs flex items-start gap-2" style={{ color: "#94A3B8" }}>
                <span className="text-amber-400 flex-shrink-0">⚠</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Architecture summary */}
      {arch && (
        <div className="p-5 rounded-xl" style={{ background: "#0D1421", border: "1px solid #1A2540" }}>
          <div className="section-label mb-3">Architecture Pattern</div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lg font-semibold text-white">{arch.architecturePattern}</span>
            <span
              className="badge"
              style={{ background: "rgba(16,185,129,0.1)", color: "#34D399", border: "1px solid rgba(16,185,129,0.2)" }}
            >
              {arch.apiDesign?.style} · {arch.apiDesign?.authentication}
            </span>
          </div>
          <div className="section-label mb-3">Tech Stack</div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(arch.techStack ?? {}).flatMap(([, techs]) =>
              techs.map((tech) => (
                <span
                  key={tech}
                  className="badge"
                  style={{ background: "rgba(30,41,59,0.8)", color: "#94A3B8", border: "1px solid #1A2540" }}
                >
                  {tech}
                </span>
              ))
            )}
          </div>
        </div>
      )}

      {/* Assumptions */}
      {data.assumptions?.length > 0 && (
        <div
          className="p-5 rounded-xl"
          style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.15)" }}
        >
          <div className="section-label mb-3" style={{ color: "#D97706" }}>Assumptions Made</div>
          <ul className="space-y-1">
            {data.assumptions.map((a, i) => (
              <li key={i} className="text-sm flex items-start gap-2" style={{ color: "#FCD34D" }}>
                <span className="flex-shrink-0">•</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
