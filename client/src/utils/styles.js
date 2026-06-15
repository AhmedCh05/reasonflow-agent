export const priorityClass = (p) =>
  ({ P0: "p0", P1: "p1", P2: "p2" }[p] ?? "p2");

export const skillClass = (s) =>
  `skill-${s?.toLowerCase() ?? "backend"}`;

export const componentTypeClass = (t) =>
  `type-${t?.toLowerCase() ?? "service"}`;

export const riskColor = (level) =>
  ({ High: "#F87171", Medium: "#FBB040", Low: "#34D399" }[level] ?? "#64748B");

export const methodColor = (method) =>
  ({
    GET:    { bg: "rgba(16,185,129,0.1)",  color: "#34D399" },
    POST:   { bg: "rgba(99,102,241,0.1)",  color: "#818CF8" },
    PUT:    { bg: "rgba(245,158,11,0.1)",  color: "#FBB040" },
    PATCH:  { bg: "rgba(245,158,11,0.1)",  color: "#FBB040" },
    DELETE: { bg: "rgba(239,68,68,0.1)",   color: "#F87171" },
  }[method] ?? { bg: "rgba(100,116,139,0.1)", color: "#94A3B8" });

export const stackCategoryIcon = (cat) =>
  ({ frontend: "🖼️", backend: "⚙️", database: "🗄️", infrastructure: "☁️", devops: "🚀", monitoring: "📊" }[cat] ?? "📦");

export const PHASE_BAR_COLORS = [
  "#6366F1", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6", "#06B6D4",
];
