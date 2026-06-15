import { useState } from 'react'

const PHASE_DEFS = [
  { id: 'parse', label: 'Parse Requirements', icon: '📋', color: '#6366F1' },
  { id: 'tasks', label: 'Decompose Tasks', icon: '🧩', color: '#10B981' },
  { id: 'timeline', label: 'Estimate Timeline', icon: '📅', color: '#F59E0B' },
  { id: 'architecture', label: 'Design Architecture', icon: '🏗️', color: '#EC4899' },
  { id: 'plan', label: 'Project Plan', icon: '🗂️', color: '#8B5CF6' },
]

function ThinkingPanel({ thinking, isActive }) {
  if (!thinking) return null
  return (
    <div className="mt-3 p-3 rounded-lg overflow-y-auto max-h-40" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #1A2540' }}>
      <div className="flex items-center gap-2 mb-2">
        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>}
        <span className="text-xs font-medium" style={{ color: '#64748B', fontFamily: 'JetBrains Mono' }}>
          {isActive ? 'thinking...' : 'thought process'}
        </span>
      </div>
      <p className="thinking-text whitespace-pre-wrap">
        {thinking.slice(-800)}
      </p>
    </div>
  )
}

function PhaseCard({ phase, state, isActive }) {
  const [expanded, setExpanded] = useState(false)
  const status = state?.status || 'pending'
  const isDone = status === 'done'
  const isRunning = status === 'running'

  const color = phase.color

  return (
    <div
      className={`phase-card p-4 transition-all duration-300 ${isRunning ? 'active' : ''} ${isDone ? 'done' : ''}`}
      style={{
        borderColor: isRunning ? color : isDone ? '#10B981' : '#1A2540',
        boxShadow: isRunning ? `0 0 20px ${color}22` : isDone ? '0 0 12px rgba(16,185,129,0.1)' : 'none',
      }}
    >
      <div className="flex items-center gap-3">
        {/* Status indicator */}
        <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-base"
          style={{ background: isDone ? 'rgba(16,185,129,0.15)' : isRunning ? `${color}22` : 'rgba(255,255,255,0.04)', border: `1px solid ${isDone ? 'rgba(16,185,129,0.3)' : isRunning ? `${color}44` : '#1A2540'}` }}>
          {isDone ? '✅' : isRunning ? <span className="text-sm animate-spin">⚙️</span> : phase.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold" style={{ color: isDone ? '#E2E8F0' : isRunning ? 'white' : '#64748B' }}>
              {phase.label}
            </span>
            {isRunning && (
              <span className="text-xs px-2 py-0.5 rounded-full animate-pulse" style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}>
                Running
              </span>
            )}
            {isDone && (
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.1)', color: '#34D399', border: '1px solid rgba(16,185,129,0.2)' }}>
                Complete
              </span>
            )}
          </div>
        </div>

        {isDone && state?.thinking && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs px-2 py-1 rounded-lg transition-all"
            style={{ color: '#64748B', background: 'rgba(255,255,255,0.04)', border: '1px solid #1A2540' }}
          >
            {expanded ? 'Hide' : 'Show'} Thinking
          </button>
        )}
      </div>

      {/* Live thinking stream */}
      {isRunning && state?.thinking && (
        <ThinkingPanel thinking={state.thinking} isActive={true} />
      )}

      {/* Collapsed done thinking */}
      {isDone && expanded && state?.thinking && (
        <ThinkingPanel thinking={state.thinking} isActive={false} />
      )}
    </div>
  )
}

export default function AgentPipeline({ phases, phaseStates, activePhase, status }) {
  const doneCount = Object.values(phaseStates).filter(p => p.status === 'done').length
  const totalPhases = phases.length
  const progress = (doneCount / totalPhases) * 100

  return (
    <div className="pt-8 animate-fade-in">
      {/* Progress header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            {status === 'done' ? '✅ Analysis Complete' : '🤖 Agent Reasoning...'}
          </h2>
          <p className="text-xs mt-1" style={{ color: '#64748B' }}>
            {status === 'done'
              ? `All ${totalPhases} phases completed successfully`
              : `Processing phase ${Math.min(doneCount + 1, totalPhases)} of ${totalPhases}`}
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold" style={{ color: status === 'done' ? '#10B981' : '#6366F1' }}>
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full mb-6 overflow-hidden" style={{ background: '#1A2540' }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${progress}%`,
            background: status === 'done'
              ? 'linear-gradient(90deg, #10B981, #34D399)'
              : 'linear-gradient(90deg, #6366F1, #818CF8)',
          }}
        />
      </div>

      {/* Phase cards */}
      <div className="space-y-3">
        {PHASE_DEFS.map((phase) => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            state={phaseStates[phase.id]}
            isActive={activePhase === phase.id}
          />
        ))}
      </div>
    </div>
  )
}
