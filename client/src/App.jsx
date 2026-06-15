import { useAgent } from "./hooks/useAgent.js";
import Header      from "./components/layout/Header.jsx";
import AnalyzePage from "./pages/AnalyzePage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";

export default function App() {
  const { status, phaseStates, results, error, startAnalysis, reset } = useAgent();

  return (
    <div className="min-h-screen grid-bg" style={{ background: "#080C14" }}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {status === "idle" && (
          <AnalyzePage onSubmit={startAnalysis} />
        )}

        {(status === "running" || status === "done") && (
          <ResultsPage
            phaseStates={phaseStates}
            status={status}
            results={results}
            onReset={reset}
          />
        )}

        {status === "error" && (
          <div className="mt-12 text-center">
            <div
              className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl"
              style={{ background: "#0D1421", border: "1px solid rgba(239,68,68,0.2)" }}
            >
              <span className="text-4xl">⚠️</span>
              <p className="text-red-400 font-medium">{error}</p>
              <button
                onClick={reset}
                className="px-5 py-2 rounded-lg text-sm font-medium"
                style={{ background: "rgba(99,102,241,0.1)", color: "#818CF8", border: "1px solid rgba(99,102,241,0.2)" }}
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
