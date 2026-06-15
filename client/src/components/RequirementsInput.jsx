import { useState } from 'react'

const SAMPLES = [
  {
    label: 'E-Commerce Platform',
    icon: '🛒',
    text: `Build a multi-vendor e-commerce platform with the following requirements:
- User registration and authentication (buyers & sellers)
- Product catalog with categories, search, and filtering
- Shopping cart and checkout with Stripe payment integration
- Vendor dashboard for inventory and order management
- Admin panel for platform oversight
- Real-time order tracking and notifications
- Product reviews and ratings system
- Mobile-responsive design
Target: 10,000 concurrent users, launch in 6 months`,
  },
  {
    label: 'AI Healthcare App',
    icon: '🏥',
    text: `Create an AI-powered healthcare management system:
- Patient portal with medical history, appointments, prescriptions
- AI symptom checker using NLP and medical knowledge base
- Telemedicine video consultation with doctors
- EHR integration (HL7 FHIR standard)
- Automated appointment scheduling and reminders
- Prescription management and pharmacy integration
- HIPAA-compliant data storage and transmission
- Analytics dashboard for healthcare providers
Constraints: HIPAA compliance, FDA regulations, 99.99% uptime SLA`,
  },
  {
    label: 'DevOps Platform',
    icon: '⚙️',
    text: `Build an internal developer platform (IDP) for engineering teams:
- Self-service infrastructure provisioning (Kubernetes clusters, databases)
- CI/CD pipeline management with GitHub/GitLab integration
- Service catalog with templates and blueprints
- Cost monitoring and optimization recommendations
- Security scanning and compliance reporting
- Developer metrics and DORA metrics tracking
- Incident management and runbook automation
- Multi-cloud support (AWS, Azure, GCP)
Team size: 200 engineers, 50+ microservices`,
  },
]

export default function RequirementsInput({ onSubmit }) {
  const [value, setValue] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!value.trim()) return
    setLoading(true)
    await onSubmit(value)
  }

  const loadSample = (sample) => setValue(sample.text)

  return (
    <div className="pt-12 pb-8 animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-6" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#818CF8' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
          Powered by Extended Thinking · Claude Sonnet 4
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          <span className="text-white">From Requirements</span>
          <br />
          <span className="gradient-text">to Full Project Plan</span>
        </h1>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: '#94A3B8' }}>
          Describe your project requirements. The reasoning agent will analyze, decompose, architect, and plan your entire project — with transparent thinking at every step.
        </p>
      </div>

      {/* Capability pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {[
          { icon: '📋', label: 'Parses Requirements' },
          { icon: '🧩', label: 'Decomposes Tasks' },
          { icon: '📅', label: 'Estimates Timeline' },
          { icon: '🏗️', label: 'Designs Architecture' },
          { icon: '🗂️', label: 'Creates Project Plan' },
        ].map(cap => (
          <div key={cap.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: '#0D1421', border: '1px solid #1A2540', color: '#94A3B8' }}>
            <span>{cap.icon}</span>
            {cap.label}
          </div>
        ))}
      </div>

      {/* Sample projects */}
      <div className="max-w-3xl mx-auto mb-6">
        <p className="text-xs font-medium mb-3" style={{ color: '#64748B' }}>SAMPLE PROJECTS</p>
        <div className="grid grid-cols-3 gap-3">
          {SAMPLES.map(s => (
            <button
              key={s.label}
              onClick={() => loadSample(s)}
              className="p-3 rounded-xl text-left transition-all hover:scale-105"
              style={{ background: '#0D1421', border: '1px solid #1A2540', color: '#94A3B8' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366F1'; e.currentTarget.style.color = '#E2E8F0' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1A2540'; e.currentTarget.style.color = '#94A3B8' }}
            >
              <div className="text-xl mb-1">{s.icon}</div>
              <div className="text-xs font-semibold">{s.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl overflow-hidden" style={{ background: '#0D1421', border: '1px solid #1A2540' }}>
          <div className="flex items-center gap-2 px-4 pt-3 pb-2 border-b" style={{ borderColor: '#1A2540' }}>
            <span className="text-xs font-mono" style={{ color: '#64748B' }}>requirements.md</span>
            <div className="ml-auto flex gap-1">
              {['#FF5F57', '#FEBC2E', '#28C840'].map(c => (
                <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />
              ))}
            </div>
          </div>
          <textarea
            value={value}
            onChange={e => setValue(e.target.value)}
            placeholder="Describe your project requirements in natural language...

Example:
- What is the project?
- Who are the users?
- What features are needed?
- Any technical constraints?
- Timeline or team size expectations?"
            rows={12}
            className="w-full px-4 py-4 text-sm leading-relaxed resize-none"
            style={{ background: 'transparent', color: '#E2E8F0', border: 'none', fontFamily: 'JetBrains Mono, monospace' }}
          />
          <div className="flex items-center justify-between px-4 py-3 border-t" style={{ borderColor: '#1A2540' }}>
            <span className="text-xs" style={{ color: '#64748B' }}>
              {value.length} chars · {value.trim().split(/\s+/).filter(Boolean).length} words
            </span>
            <button
              onClick={handleSubmit}
              disabled={!value.trim() || loading}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: value.trim() ? 'linear-gradient(135deg, #6366F1, #818CF8)' : '#1A2540', color: 'white' }}
              onMouseEnter={e => { if (value.trim()) e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
            >
              {loading ? (
                <>
                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Starting...
                </>
              ) : (
                <>🚀 Analyze Project</>
              )}
            </button>
          </div>
        </div>
        <p className="text-center text-xs mt-3" style={{ color: '#475569' }}>
          The agent uses extended thinking to reason through each phase step by step
        </p>
      </div>
    </div>
  )
}
