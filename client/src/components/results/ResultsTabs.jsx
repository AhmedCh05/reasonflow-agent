import { useState } from "react";
import { RESULT_TABS } from "../../constants/index.js";
import OverviewTab      from "./tabs/OverviewTab.jsx";
import TasksTab         from "./tabs/TasksTab.jsx";
import TimelineTab      from "./tabs/TimelineTab.jsx";
import ArchitectureTab  from "./tabs/ArchitectureTab.jsx";
import PlanTab          from "./tabs/PlanTab.jsx";

export default function ResultsTabs({ results }) {
  const [activeTab, setActiveTab] = useState("overview");
  const { parsedReq, tasks, timeline, architecture, projectPlan } = results;

  return (
    <div className="mt-8 animate-slide-up">
      {/* Tab bar */}
      <div
        className="flex gap-1 p-1 rounded-xl mb-6 overflow-x-auto"
        style={{ background: "#0D1421", border: "1px solid #1A2540" }}
      >
        {RESULT_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn flex-shrink-0 ${activeTab === tab.id ? "active" : ""}`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div key={activeTab} className="animate-fade-in">
        {activeTab === "overview"     && <OverviewTab     data={parsedReq}    tasks={tasks} timeline={timeline} arch={architecture} />}
        {activeTab === "tasks"        && <TasksTab        data={tasks} />}
        {activeTab === "timeline"     && <TimelineTab     data={timeline} />}
        {activeTab === "architecture" && <ArchitectureTab data={architecture} />}
        {activeTab === "plan"         && <PlanTab         data={projectPlan} />}
      </div>
    </div>
  );
}
