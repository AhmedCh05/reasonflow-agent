export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid #1A2540",
        background: "rgba(8,12,20,0.85)",
        backdropFilter: "blur(12px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
            style={{ background: "linear-gradient(135deg, #0078D4, #50E6FF)" }}
          >
            🤖
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight">ReasonFlow</span>
            <span
              className="text-xs font-mono px-2 py-0.5 rounded"
              style={{
                background: "rgba(0,120,212,0.15)",
                color: "#50E6FF",
                border: "1px solid rgba(0,120,212,0.3)",
              }}
            >
              Reasoning Agent
            </span>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Foundry badge */}
          <div
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{
              background: "rgba(0,120,212,0.1)",
              color: "#50E6FF",
              border: "1px solid rgba(0,120,212,0.2)",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 21 21" fill="none">
              <path d="M10.5 0L21 5.25V15.75L10.5 21L0 15.75V5.25L10.5 0Z" fill="#0078D4" fillOpacity="0.8"/>
              <path d="M10.5 4L17 7.5V14.5L10.5 18L4 14.5V7.5L10.5 4Z" fill="#50E6FF" fillOpacity="0.6"/>
            </svg>
            Azure AI Foundry
          </div>

          {/* Hackathon badge */}
          <span className="text-xs hidden md:block" style={{ color: "#64748B" }}>
            Microsoft Agents League Hackathon
          </span>

          {/* Live indicator */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{
              background: "rgba(16,185,129,0.1)",
              color: "#34D399",
              border: "1px solid rgba(16,185,129,0.2)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI Active
          </div>
        </div>
      </div>
    </header>
  );
}
