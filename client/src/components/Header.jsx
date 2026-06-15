export default function Header() {
  return (
    <header className="border-b" style={{ borderColor: '#1A2540', background: 'rgba(8,12,20,0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ background: 'linear-gradient(135deg, #6366F1, #818CF8)' }}>
            🤖
          </div>
          <div>
            <span className="font-bold text-white tracking-tight">ReasonFlow</span>
            <span className="ml-2 text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(99,102,241,0.15)', color: '#818CF8', border: '1px solid rgba(99,102,241,0.2)' }}>
              Reasoning Agent
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs hidden sm:block" style={{ color: '#64748B' }}>
            Microsoft Agents League Hackathon
          </span>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'rgba(16,185,129,0.1)', color: '#34D399', border: '1px solid rgba(16,185,129,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            AI Active
          </div>
        </div>
      </div>
    </header>
  )
}
