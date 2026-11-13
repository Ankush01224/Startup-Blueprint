import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trash2, ExternalLink } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function History() {
  const [history, setHistory] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('blueprints') || '[]')
    setHistory(data)
  }, [])

  const deleteEntry = (id) => {
    const updated = history.filter((h) => h.id !== id)
    setHistory(updated)
    localStorage.setItem('blueprints', JSON.stringify(updated))
  }

  const loadBlueprint = (entry) => {
    // Navigate to home with state
    navigate('/', { state: { blueprint: entry.blueprint, idea: entry.idea } })
  }

  if (history.length === 0) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">📋</p>
        <p className="text-gray-400 text-lg">No saved blueprints yet.</p>
        <p className="text-gray-600 text-sm mt-2">Generate your first startup blueprint to see it here.</p>
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-white mb-6">Saved Blueprints</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card hover:border-brand-700 transition-all group"
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <p className="font-bold text-white text-sm">{entry.blueprint?.overview?.name || 'Startup Blueprint'}</p>
                <p className="text-brand-400 text-xs">{entry.blueprint?.overview?.tagline || ''}</p>
              </div>
              <button
                onClick={() => deleteEntry(entry.id)}
                className="text-gray-600 hover:text-red-400 transition-colors shrink-0"
              >
                <Trash2 size={15} />
              </button>
            </div>
            <p className="text-gray-400 text-xs line-clamp-3 mb-4">{entry.idea}</p>
            <div className="flex items-center justify-between">
              <p className="text-gray-600 text-xs">{new Date(entry.createdAt).toLocaleDateString()}</p>
              <button
                onClick={() => loadBlueprint(entry)}
                className="flex items-center gap-1 text-brand-400 hover:text-brand-300 text-xs font-medium transition-colors"
              >
                Open <ExternalLink size={12} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  )
}
