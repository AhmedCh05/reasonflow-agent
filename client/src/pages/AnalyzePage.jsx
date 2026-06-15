import { useState, useEffect } from "react";
import { SAMPLE_PROJECTS } from "../constants/index.js";

function FoundryStatusBadge() {
  const [status, setStatus] = useState(null); // null = loading

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => setStatus({ status: "error" }));
  }, []);

  if (!status) return null;

  const isReady   = status.status === "ok";
  const hasIQ     = status.foundryIQ;

  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {/* Agent readiness */}
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
        style={{
          background: isReady ? "rgba(16,185,129,0.1)" : "rgba(245,158,11,0.1)",
          color:      isReady ? "#34D399" : "#FBB040",
          border:     `1px solid ${isReady ? "rgba(16,185,129,0.2)" : "rgba(245,158,11,0.2)"}`,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: isReady ? "#34D399" : "#FBB040", animation: isReady ? "none" : "pulse 1s infinite" }}
        />
        {isReady ? `Agent ready · ${status.deployment ?? "gpt-4o"}` : "Agent starting…"}
      </div>

      {/* Foundry IQ */}
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
        style={{
          background: hasIQ ? "rgba(0,120,212,0.1)" : "rgba(100,116,139,0.08)",
          color:      hasIQ ? "#50E6FF" : "#64748B",
          border:     `1px solid ${hasIQ ? "rgba(0,120,212,0.25)" : "rgba(100,116,139,0.15)"}`,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 21 21" fill="none">
          <path d="M10.5 0L21 5.25V15.75L10.5 21L0 15.75V5.25L10.5 0Z" fill={hasIQ ? "#0078D4" : "#475569"} fillOpacity="0.8"/>
          <path d="M10.5 4L17 7.5V14.5L10.5 18L4 14.5V7.5L10.5 4Z" fill={hasIQ ? "#50E6FF" : "#64748B"} fillOpacity="0.6"/>
        </svg>
        {hasIQ ? "Foundry IQ · Knowledge grounding active" : "Foundry IQ · not configured"}
      </div>
    </div>
  );
}

export default function AnalyzePage({ onSubmit }) {
  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!value.trim()) return;
    setSubmitting(true);
    await onSubmit(value);
    setSubmitting(false);
  };

  return (
    <div className="pt-12 pb-8 animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-10">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-6"
          style={{
            background: "rgba(0,120,212,0.1)",
            border: "1px solid rgba(0,120,212,0.25)",
            color: "#50E6FF",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#50E6FF" }} />
          Powered by Azure AI Foundry · GPT-4o Reasoning
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          <span className="text-white">From Requirements</span>
          <br />
          <span className="gradient-text">to Full Project Plan</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "#94A3B8" }}>
          Describe your project. The Foundry IQ reasoning agent will analyze, decompose,
          architect, and plan it — with transparent thinking at every step.
        </p>
      </div>

      {/* Live Foundry status */}
      <FoundryStatusBadge />

      {/* Capability pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {[
          { icon: "📋", label: "Parses Requirements" },
          { icon: "🧩", label: "Decomposes Tasks" },
          { icon: "📅", label: "Estimates Timeline" },
          { icon: "🏗️", label: "Designs Architecture" },
          { icon: "🗂️", label: "Creates Project Plan" },
        ].map((cap) => (
          <div
            key={cap.label}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{ background: "#0D1421", border: "1px solid #1A2540", color: "#94A3B8" }}
          >
            <span>{cap.icon}</span>
            {cap.label}
          </div>
        ))}
      </div>

      {/* Sample projects */}
      <div className="max-w-3xl mx-auto mb-6">
        <p className="text-xs font-medium mb-3" style={{ color: "#64748B" }}>SAMPLE PROJECTS</p>
        <div className="grid grid-cols-3 gap-3">
          {SAMPLE_PROJECTS.map((s) => (
            <button
              key={s.label}
              onClick={() => setValue(s.text)}
              className="p-3 rounded-xl text-left transition-all hover:scale-105"
              style={{ background: "#0D1421", border: "1px solid #1A2540", color: "#94A3B8" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#0078D4";
                e.currentTarget.style.color = "#E2E8F0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#1A2540";
                e.currentTarget.style.color = "#94A3B8";
              }}
            >
              <div className="text-xl mb-1">{s.icon}</div>
              <div className="text-xs font-semibold">{s.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="max-w-3xl mx-auto">
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: "#0D1421", border: "1px solid #1A2540" }}
        >
          {/* Fake title bar */}
          <div
            className="flex items-center gap-2 px-4 pt-3 pb-2 border-b"
            style={{ borderColor: "#1A2540" }}
          >
            <span className="text-xs font-mono" style={{ color: "#64748B" }}>requirements.md</span>
            <div className="ml-auto flex gap-1">
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />
              ))}
            </div>
          </div>

          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={"Describe your project requirements in natural language...\n\nExample:\n- What is the project?\n- Who are the users?\n- What features are needed?\n- Any technical constraints?\n- Timeline or team size?"}
            rows={12}
            className="w-full px-4 py-4 text-sm leading-relaxed resize-none"
            style={{
              background: "transparent",
              color: "#E2E8F0",
              border: "none",
              fontFamily: "JetBrains Mono, monospace",
            }}
          />

          <div
            className="flex items-center justify-between px-4 py-3 border-t"
            style={{ borderColor: "#1A2540" }}
          >
            <span className="text-xs" style={{ color: "#64748B" }}>
              {value.length} chars · {value.trim().split(/\s+/).filter(Boolean).length} words
            </span>
            <button
              onClick={handleSubmit}
              disabled={!value.trim() || submitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: value.trim()
                  ? "linear-gradient(135deg, #0078D4, #50E6FF)"
                  : "#1A2540",
                color: "white",
              }}
              onMouseEnter={(e) => { if (value.trim()) e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
            >
              {submitting ? (
                <>
                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Starting…
                </>
              ) : (
                "🚀 Analyze with Foundry IQ"
              )}
            </button>
          </div>
        </div>
        <p className="text-center text-xs mt-3" style={{ color: "#475569" }}>
          The agent reasons step by step through each phase using Azure AI Foundry
        </p>
      </div>
    </div>
  );
}
