import { useState } from 'react'

const SKILL_CLASS = {
  Frontend: 'skill-frontend', Backend: 'skill-backend',
  DevOps: 'skill-devops', Design: 'skill-design', QA: 'skill-qa'
}

function TaskRow({ task }) {
  return (
    <div className="flex items-center gap-3 py-2 px-3 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)' }}>
      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#374151' }}></span>
      <span className="flex-1 text-xs" style={{ color: '#CBD5E1', fontFamily: 'JetBrains Mono' }}>{task.id}</span>
      <span className="flex-3 text-sm" style={{ color: '#94A3B8' }}>{task.title}</span>
      <span className={`badge ml-auto flex-shrink-0 ${SKILL_CLASS[task.skillRequired] || 'skill-frontend'}`}>
        {task.skillRequired}
      </span>
      <span className="text-xs flex-shrink-0" style={{ color: '#64748B', fontFamily: 'JetBrains Mono' }}>{task.hours}h</span>
    </div>
  )
}

function StoryCard({ story }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-xl overflow-hidden" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid #1A2540' }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 transition-colors"
      >
        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#6366F1' }}></span>
        <span className="text-xs font-mono flex-shrink-0" style={{ color: '#64748B' }}>{story.id}</span>
        <span className="flex-1 text-sm font-medium" style={{ color: '#E2E8F0' }}>{story.title}</span>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="sprint-chip">{story.storyPoints} pts</span>
          <span className="text-xs" style={{ color: '#64748B' }}>{story.tasks.length} tasks</span>
          <span style={{ color: '#64748B' }}>{open ? '▲' : '▼'}</span>
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-2 animate-fade-in">
          <div className="text-xs p-3 rounded-lg" style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.1)', color: '#818CF8' }}>
            As a <strong>{story.asA}</strong>, I want to <strong>{story.iWant}</strong>, so that <strong>{story.soThat}</strong>
          </div>
          <div className="space-y-1.5">
            {story.tasks.map(task => <TaskRow key={task.id} task={task} />)}
          </div>
        </div>
      )}
    </div>
  )
}

function EpicCard({ epic }) {
  const [open, setOpen] = useState(true)
  const totalPoints = epic.stories.reduce((a, s) => a + s.storyPoints, 0)
  const totalHours = epic.stories.reduce((a, s) => a + s.tasks.reduce((b, t) => b + t.hours, 0), 0)

  return (
    <div className="phase-card p-0 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
          🏔
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono" style={{ color: '#64748B' }}>{epic.id}</span>
            <span className={`badge ${epic.priority === 'P0' ? 'p0' : epic.priority === 'P1' ? 'p1' : 'p2'}`}>
              {epic.priority}
            </span>
          </div>
          <h3 className="text-base font-semibold text-white">{epic.title}</h3>
          <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{epic.description}</p>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span className="sprint-chip">{totalPoints} pts</span>
          <span className="text-xs" style={{ color: '#64748B' }}>{totalHours}h · {epic.stories.length} stories</span>
        </div>
        <span style={{ color: '#64748B' }} className="ml-2">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-3 animate-fade-in">
          {epic.stories.map(story => <StoryCard key={story.id} story={story} />)}
        </div>
      )}
    </div>
  )
}

export default function TasksTab({ data }) {
  if (!data) return null

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Epics', value: data.epics?.length, icon: '🏔' },
          { label: 'Story Points', value: data.totalStoryPoints, icon: '🎯' },
          { label: 'Est. Hours', value: data.totalHours, icon: '⏱️' },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-xl text-center" style={{ background: '#0D1421', border: '1px solid #1A2540' }}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-bold" style={{ color: '#818CF8' }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color: '#64748B' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Epics */}
      <div className="space-y-4">
        {data.epics?.map(epic => <EpicCard key={epic.id} epic={epic} />)}
      </div>
    </div>
  )
}
