export default function PitchDeckSection({ data }) {
  if (!data) return null
  const slides = [
    { title: 'Problem', key: 'problem', icon: '⚡' },
    { title: 'Solution', key: 'solution', icon: '💡' },
    { title: 'Market Size', key: 'market', icon: '🌏' },
    { title: 'Business Model', key: 'business_model', icon: '💼' },
    { title: 'Revenue', key: 'revenue', icon: '💰' },
    { title: 'Vision', key: 'vision', icon: '🚀' },
  ]
  return (
    <div className="space-y-4">
      <p className="text-gray-400 text-sm">Auto-generated pitch deck outline — ready to present or export.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {slides.map((s, i) => (
          <div key={s.key} className="card relative overflow-hidden">
            <div className="absolute top-3 right-4 text-4xl opacity-10">{s.icon}</div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-1">Slide {i + 1}</p>
            <p className="text-brand-300 font-bold mb-2">{s.title}</p>
            <p className="text-gray-200 text-sm">{data[s.key]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
