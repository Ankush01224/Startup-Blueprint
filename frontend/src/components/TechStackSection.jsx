export default function TechStackSection({ data }) {
  if (!data) return null
  const categories = [
    { key: 'frontend', label: 'Frontend', color: 'text-blue-400 bg-blue-900' },
    { key: 'backend', label: 'Backend', color: 'text-purple-400 bg-purple-900' },
    { key: 'database', label: 'Database', color: 'text-green-400 bg-green-900' },
    { key: 'ai', label: 'AI / ML', color: 'text-yellow-400 bg-yellow-900' },
    { key: 'deployment', label: 'Deployment', color: 'text-red-400 bg-red-900' },
    { key: 'ibm', label: 'IBM Services', color: 'text-brand-400 bg-brand-900' },
  ]
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) =>
          data[cat.key] ? (
            <div key={cat.key} className="card">
              <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${cat.color.split(' ')[0]}`}>{cat.label}</p>
              <div className="flex flex-wrap gap-2">
                {data[cat.key].map((tech, i) => (
                  <span key={i} className={`badge ${cat.color}`}>{tech}</span>
                ))}
              </div>
            </div>
          ) : null
        )}
      </div>
      {data.rationale && (
        <div className="card">
          <p className="section-title">Rationale</p>
          <p className="text-gray-300 text-sm">{data.rationale}</p>
        </div>
      )}
    </div>
  )
}
