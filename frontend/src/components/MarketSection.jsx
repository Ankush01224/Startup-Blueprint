export default function MarketSection({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'TAM', sub: 'Total Addressable Market', value: data.tam },
          { label: 'SAM', sub: 'Serviceable Addressable Market', value: data.sam },
          { label: 'SOM', sub: 'Serviceable Obtainable Market', value: data.som },
        ].map((m) => (
          <div key={m.label} className="card text-center">
            <p className="text-3xl font-extrabold text-brand-400">{m.label}</p>
            <p className="text-xs text-gray-500 mb-2">{m.sub}</p>
            <p className="text-gray-200 text-sm">{m.value}</p>
          </div>
        ))}
      </div>
      <div className="card">
        <p className="section-title">Market Trends</p>
        <ul className="space-y-2">
          {data.trends?.map((t, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-300">
              <span className="text-brand-400 mt-0.5">▸</span>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="card">
        <p className="section-title">Growth Opportunities</p>
        <p className="text-gray-300 text-sm">{data.growth_opportunities}</p>
      </div>
    </div>
  )
}
