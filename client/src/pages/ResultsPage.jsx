import AgentPipeline from "../components/agent/AgentPipeline.jsx";
import ResultsTabs    from "../components/results/ResultsTabs.jsx";

export default function ResultsPage({ phaseStates, status, results, onReset }) {
  return (
    <div className="space-y-6">
      <AgentPipeline phaseStates={phaseStates} status={status} />

      {status === "done" && results && (
        <ResultsTabs results={results} />
      )}

      {status === "done" && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onReset}
            className="px-6 py-3 rounded-xl font-semibold text-sm transition-all"
            style={{ background: "rgba(99,102,241,0.1)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.3)" }}
          >
            ← Analyze Another Project
          </button>
        </div>
      )}
    </div>
  );
}
