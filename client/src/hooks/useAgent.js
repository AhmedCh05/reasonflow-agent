import { useState, useRef, useCallback } from "react";
import { streamAnalysis } from "../services/agentApi.js";

/**
 * Manages the full agent run lifecycle.
 * Returns state + a `startAnalysis(requirements)` trigger.
 */
export function useAgent() {
  const [status, setStatus] = useState("idle"); // idle | running | done | error
  const [phaseStates, setPhaseStates] = useState({}); // { [phaseId]: { status, thinking, data } }
  const [activePhase, setActivePhase] = useState(null);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const abortRef = useRef(null);

  const reset = () => {
    setStatus("idle");
    setPhaseStates({});
    setActivePhase(null);
    setResults(null);
    setError(null);
  };

  const startAnalysis = useCallback(async (requirements) => {
    // Cancel any in-flight request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("running");
    setPhaseStates({});
    setActivePhase(null);
    setResults(null);
    setError(null);

    try {
      await streamAnalysis(
        requirements,
        {
          onStart: () => {},

          onPhaseStart: ({ phase }) => {
            setActivePhase(phase);
            setPhaseStates((prev) => ({
              ...prev,
              [phase]: { status: "running", thinking: "", data: null },
            }));
          },

          onThinking: ({ phase, chunk }) => {
            setPhaseStates((prev) => ({
              ...prev,
              [phase]: {
                ...prev[phase],
                thinking: (prev[phase]?.thinking ?? "") + chunk,
              },
            }));
          },

          onPhaseComplete: ({ phase, data }) => {
            setPhaseStates((prev) => ({
              ...prev,
              [phase]: { ...prev[phase], status: "done", data },
            }));
          },

          onComplete: ({ results }) => {
            setResults(results);
            setStatus("done");
            setActivePhase(null);
          },

          onError: ({ message }) => {
            setError(message);
            setStatus("error");
          },
        },
        controller.signal
      );
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message);
        setStatus("error");
      }
    }
  }, []);

  return { status, phaseStates, activePhase, results, error, startAnalysis, reset };
}
