export default function OverviewSection({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="card">
        <h2 className="text-2xl font-extrabold text-white">{data.name}</h2>
        <p className="text-brand-400 font-semibold mt-1">{data.tagline}</p>
        <p className="text-gray-300 mt-3 text-sm leading-relaxed">{data.pitch}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: 'Problem', value: data.problem },
          { label: 'Solution', value: data.solution },
          { label: 'Target Users', value: data.target_users },
          { label: 'Unique Value Prop', value: data.uvp },
        ].map((item) => (
          <div key={item.label} className="card">
            <p className="text-xs text-brand-400 font-semibold uppercase tracking-wider mb-1">{item.label}</p>
            <p className="text-gray-200 text-sm">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
