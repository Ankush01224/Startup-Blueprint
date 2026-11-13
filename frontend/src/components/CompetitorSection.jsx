export default function CompetitorSection({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      <div className="card">
        <p className="text-xs text-gray-500 mb-3 italic">Sources: Startup India, Y Combinator, TechCrunch, Government Innovation Docs</p>
        <p className="section-title">Competitive Landscape</p>
        <p className="text-gray-300 text-sm mb-4">{data.overview}</p>
        <div className="space-y-3">
          {data.competitors?.map((c, i) => (
            <div key={i} className="border border-gray-800 rounded-xl p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-white">{c.name}</p>
                  <p className="text-gray-400 text-sm">{c.description}</p>
                </div>
                <span className={`badge shrink-0 ${
                  c.threat === 'High' ? 'bg-red-900 text-red-300' :
                  c.threat === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                  'bg-green-900 text-green-300'
                }`}>{c.threat} threat</span>
              </div>
              {c.weakness && (
                <p className="mt-2 text-xs text-gray-500">
                  <span className="text-brand-400">Your edge:</span> {c.weakness}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <p className="section-title">Your Competitive Advantage</p>
        <p className="text-gray-300 text-sm">{data.advantage}</p>
      </div>
    </div>
  )
}
