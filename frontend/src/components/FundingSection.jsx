export default function FundingSection({ data }) {
  if (!data) return null
  return (
    <div className="space-y-4">
      {data.options?.map((opt, i) => (
        <div key={i} className="card flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="badge bg-green-900 text-green-300">{opt.type}</span>
              <p className="font-bold text-white">{opt.name}</p>
            </div>
            <p className="text-gray-300 text-sm">{opt.description}</p>
          </div>
          {opt.amount && (
            <div className="text-right shrink-0">
              <p className="text-green-400 font-bold text-lg">{opt.amount}</p>
              <p className="text-gray-500 text-xs">funding</p>
            </div>
          )}
        </div>
      ))}
      <div className="card">
        <p className="section-title">Eligibility Tips</p>
        <ul className="space-y-2">
          {data.tips?.map((t, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-300">
              <span className="text-yellow-400">✦</span> {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
