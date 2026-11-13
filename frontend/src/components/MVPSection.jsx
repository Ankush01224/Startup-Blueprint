export default function MVPSection({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.weeks?.map((w, i) => (
          <div key={i} className="card">
            <p className="text-brand-400 font-bold text-sm mb-2">Week {i + 1}</p>
            <p className="text-white font-semibold mb-2">{w.theme}</p>
            <ul className="space-y-1">
              {w.tasks?.map((t, j) => (
                <li key={j} className="flex gap-2 text-xs text-gray-400">
                  <span className="text-gray-600">□</span> {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card">
          <p className="section-title">30-Day Milestones</p>
          <ul className="space-y-2">
            {data.milestones_30?.map((m, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-300">
                <span className="text-brand-400">→</span> {m}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <p className="section-title">Success Metrics</p>
          <ul className="space-y-2">
            {data.metrics?.map((m, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-300">
                <span className="text-green-400">✓</span> {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
