import { useState } from 'react'
import OverviewTab from './tabs/OverviewTab.jsx'
import TasksTab from './tabs/TasksTab.jsx'
import TimelineTab from './tabs/TimelineTab.jsx'
import ArchitectureTab from './tabs/ArchitectureTab.jsx'
import PlanTab from './tabs/PlanTab.jsx'

const TABS = [
  { id: 'overview', label: 'Overview', icon: '📋' },
  { id: 'tasks', label: 'Task Breakdown', icon: '🧩' },
  { id: 'timeline', label: 'Timeline', icon: '📅' },
  { id: 'architecture', label: 'Architecture', icon: '🏗️' },
  { id: 'plan', label: 'Project Plan', icon: '🗂️' },
]

export default function ResultsTabs({ results }) {
  const [activeTab, setActiveTab] = useState('overview')

  const { parsedReq, taskBreakdown, timeline, architecture, projectPlan } = results

  return (
    <div className="mt-8 animate-slide-up">
      {/* Tab bar */}
      <div className="flex gap-1 p-1 rounded-xl mb-6 overflow-x-auto" style={{ background: '#0D1421', border: '1px solid #1A2540' }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn flex-shrink-0 ${activeTab === tab.id ? 'active' : ''}`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="animate-fade-in" key={activeTab}>
        {activeTab === 'overview' && <OverviewTab data={parsedReq} tasks={taskBreakdown} timeline={timeline} arch={architecture} />}
        {activeTab === 'tasks' && <TasksTab data={taskBreakdown} />}
        {activeTab === 'timeline' && <TimelineTab data={timeline} />}
        {activeTab === 'architecture' && <ArchitectureTab data={architecture} />}
        {activeTab === 'plan' && <PlanTab data={projectPlan} />}
      </div>
    </div>
  )
}
