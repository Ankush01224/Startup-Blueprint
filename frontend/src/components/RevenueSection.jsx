export default function RevenueSection({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="card">
        <p className="section-title">Revenue Model</p>
        <ul className="space-y-2">
          {data.models?.map((m, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-300">
              <span className="text-green-400">$</span> {m}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card">
          <p className="section-title">Cost Structure</p>
          <ul className="space-y-1">
            {data.costs?.map((c, i) => (
              <li key={i} className="text-sm text-gray-300">• {c}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <p className="section-title">Key Partners</p>
          <ul className="space-y-1">
            {data.partners?.map((p, i) => (
              <li key={i} className="text-sm text-gray-300">• {p}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card">
        <p className="section-title">Marketing Channels</p>
        <div className="flex flex-wrap gap-2">
          {data.channels?.map((c, i) => (
            <span key={i} className="badge bg-brand-900 text-brand-300">{c}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
