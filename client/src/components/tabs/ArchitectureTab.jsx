const TYPE_ICONS = {
  Frontend: '🖥️', Backend: '⚙️', Database: '🗄️',
  Cache: '⚡', Queue: '📬', Gateway: '🔀', Service: '🔧'
}

const STACK_CATEGORY_ICONS = {
  frontend: '🖼️', backend: '⚙️', database: '🗄️',
  infrastructure: '☁️', devops: '🚀', monitoring: '📊'
}

function ComponentNode({ comp }) {
  const typeKey = comp.type?.toLowerCase()
  return (
    <div className="arch-node">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
          style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.15)' }}>
          {TYPE_ICONS[comp.type] || '⚙️'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm text-white truncate">{comp.name}</div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`badge type-${typeKey || 'service'}`}>{comp.type}</span>
            <span className="text-xs font-mono" style={{ color: '#818CF8' }}>{comp.technology}</span>
          </div>
        </div>
      </div>
      <p className="text-xs mb-2" style={{ color: '#64748B' }}>{comp.responsibility}</p>
      <div className="text-xs px-2 py-1 rounded" style={{ background: 'rgba(16,185,129,0.05)', color: '#34D399', border: '1px solid rgba(16,185,129,0.1)' }}>
        📈 {comp.scalingStrategy}
      </div>
    </div>
  )
}

export default function ArchitectureTab({ data }) {
  if (!data) return null

  return (
    <div className="space-y-6">
      {/* Pattern header */}
      <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))', border: '1px solid rgba(99,102,241,0.2)' }}>
        <div className="section-label mb-2">Architecture Pattern</div>
        <div className="flex items-center gap-4 flex-wrap">
          <h2 className="text-xl font-bold text-white">{data.architecturePattern}</h2>
          <div className="flex gap-2">
            <span className="badge" style={{ background: 'rgba(16,185,129,0.1)', color: '#34D399', border: '1px solid rgba(16,185,129,0.2)' }}>
              {data.apiDesign?.style}
            </span>
            <span className="badge" style={{ background: 'rgba(245,158,11,0.1)', color: '#FBB040', border: '1px solid rgba(245,158,11,0.2)' }}>
              {data.apiDesign?.authentication}
            </span>
          </div>
        </div>
        <p className="text-sm mt-2" style={{ color: '#94A3B8' }}>{data.scalabilityNotes}</p>
        <p className="text-sm mt-1" style={{ color: '#64748B' }}>🚀 {data.deploymentStrategy}</p>
      </div>

      {/* System Components */}
      <div>
        <div className="section-label mb-4">System Components</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.systemComponents?.map((comp, i) => (
            <ComponentNode key={i} comp={comp} />
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="p-5 rounded-xl" style={{ background: '#0D1421', border: '1px solid #1A2540' }}>
        <div className="section-label mb-4">Technology Stack</div>
        <div className="grid sm:grid-cols-2 gap-4">
          {Object.entries(data.techStack || {}).map(([category, techs]) => (
            <div key={category}>
              <div className="flex items-center gap-2 mb-2">
                <span>{STACK_CATEGORY_ICONS[category] || '📦'}</span>
                <span className="text-xs font-semibold capitalize" style={{ color: '#64748B' }}>{category}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {techs.map(tech => (
                  <span key={tech} className="badge" style={{ background: 'rgba(30,41,59,0.8)', color: '#94A3B8', border: '1px solid #1A2540', fontFamily: 'JetBrains Mono' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* API Endpoints */}
      {data.apiDesign?.endpoints?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: '#0D1421', border: '1px solid #1A2540' }}>
          <div className="section-label mb-4">API Endpoints</div>
          <div className="space-y-2">
            {data.apiDesign.endpoints.map((ep, i) => {
              const methodColors = {
                GET: { bg: 'rgba(16,185,129,0.1)', color: '#34D399' },
                POST: { bg: 'rgba(99,102,241,0.1)', color: '#818CF8' },
                PUT: { bg: 'rgba(245,158,11,0.1)', color: '#FBB040' },
                PATCH: { bg: 'rgba(245,158,11,0.1)', color: '#FBB040' },
                DELETE: { bg: 'rgba(239,68,68,0.1)', color: '#F87171' },
              }
              const mc = methodColors[ep.method] || methodColors.GET
              return (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid #1A2540' }}>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded flex-shrink-0 w-16 text-center" style={{ background: mc.bg, color: mc.color }}>
                    {ep.method}
                  </span>
                  <span className="text-xs font-mono flex-1" style={{ color: '#818CF8' }}>{ep.path}</span>
                  <span className="text-xs flex-2" style={{ color: '#64748B' }}>{ep.description}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Data Models */}
      {data.dataModels?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: '#0D1421', border: '1px solid #1A2540' }}>
          <div className="section-label mb-4">Data Models</div>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.dataModels.map((model, i) => (
              <div key={i} className="p-4 rounded-xl" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid #1A2540' }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-bold" style={{ color: '#818CF8', fontFamily: 'JetBrains Mono' }}>
                    {model.entity}
                  </span>
                  <span style={{ color: '#374151' }}>entity</span>
                </div>
                <div className="space-y-1.5">
                  {model.fields?.map((field, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs">
                      <span className="font-mono" style={{ color: '#34D399', minWidth: '80px' }}>{field.name}</span>
                      <span className="font-mono" style={{ color: '#F59E0B' }}>{field.type}</span>
                      <span className="text-right flex-1" style={{ color: '#475569' }}>{field.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Security */}
      {data.securityConsiderations?.length > 0 && (
        <div className="p-5 rounded-xl" style={{ background: 'rgba(239,68,68,0.03)', border: '1px solid rgba(239,68,68,0.1)' }}>
          <div className="section-label mb-3" style={{ color: '#DC2626' }}>🔐 Security Considerations</div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {data.securityConsiderations.map((s, i) => (
              <li key={i} className="text-sm flex items-start gap-2" style={{ color: '#CBD5E1' }}>
                <span className="text-red-400 flex-shrink-0">🛡</span>{s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
