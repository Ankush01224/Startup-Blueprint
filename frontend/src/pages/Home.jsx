import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Download, Cpu } from 'lucide-react'
import { generateBlueprint } from '../services/api'
import { usePDFExport } from '../hooks/usePDFExport'
import TabPanel from '../components/TabPanel'
import Loader from '../components/Loader'
import OverviewSection from '../components/OverviewSection'
import MarketSection from '../components/MarketSection'
import RevenueSection from '../components/RevenueSection'
import FundingSection from '../components/FundingSection'
import CompetitorSection from '../components/CompetitorSection'
import TechStackSection from '../components/TechStackSection'
import MVPSection from '../components/MVPSection'
import PitchDeckSection from '../components/PitchDeckSection'

const TABS = [
  { id: 'overview', label: 'Overview', icon: '🏢' },
  { id: 'market', label: 'Market', icon: '📊' },
  { id: 'revenue', label: 'Revenue', icon: '💰' },
  { id: 'customers', label: 'MVP', icon: '🗓️' },
  { id: 'funding', label: 'Funding', icon: '🏦' },
  { id: 'competitors', label: 'Competitors', icon: '🔍' },
  { id: 'techstack', label: '⚙ Tech Stack', icon: null },
  { id: 'pitchdeck', label: 'Pitch Deck', icon: '🎤' },
]

const EXAMPLE_IDEAS = [
  'AI system for railway safety monitoring',
  'Hyperlocal grocery delivery using drones in Tier-2 cities',
  'Mental health companion app for college students in India',
  'B2B platform connecting farmers directly to restaurants',
]

export default function Home() {
  const [idea, setIdea] = useState('')
  const [loading, setLoading] = useState(false)
  const [blueprint, setBlueprint] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [error, setError] = useState(null)
  const { exportPDF } = usePDFExport()

  const handleGenerate = async () => {
    if (!idea.trim()) return
    setLoading(true)
    setError(null)
    setBlueprint(null)
    try {
      const data = await generateBlueprint(idea)
      setBlueprint(data)
      setActiveTab('overview')
      // Save to local history
      const history = JSON.parse(localStorage.getItem('blueprints') || '[]')
      history.unshift({ id: Date.now(), idea, blueprint: data, createdAt: new Date().toISOString() })
      localStorage.setItem('blueprints', JSON.stringify(history.slice(0, 20)))
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong while generating your blueprint. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const renderSection = () => {
    if (!blueprint) return null
    switch (activeTab) {
      case 'overview': return <OverviewSection data={blueprint.overview} />
      case 'market': return <MarketSection data={blueprint.market} />
      case 'revenue': return <RevenueSection data={blueprint.revenue} />
      case 'customers': return <MVPSection data={blueprint.mvp} />
      case 'funding': return <FundingSection data={blueprint.funding} />
      case 'competitors': return <CompetitorSection data={blueprint.competitors} />
      case 'techstack': return <TechStackSection data={blueprint.techstack} />
      case 'pitchdeck': return <PitchDeckSection data={blueprint.pitch_deck} />
      default: return null
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
          Startup Blueprint Generator
        </h1>
        <p className="text-gray-400 text-lg">Turn your startup idea into a complete business plan in under 60 seconds.</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Cpu size={14} className="text-brand-400" />
          <span className="text-xs text-brand-400 font-semibold">Powered by IBM Granite via watsonx.ai</span>
        </div>
      </div>

      {/* Input */}
      <div className="card mb-6">
        <label className="block text-sm font-semibold text-gray-300 mb-2">Describe your startup idea</label>
        <textarea
          className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-500 placeholder-gray-600"
          rows={4}
          placeholder="e.g. An AI-powered platform that helps farmers predict crop diseases using satellite imagery..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && e.ctrlKey && handleGenerate()}
        />
        <div className="flex flex-wrap gap-2 mt-3 mb-4">
          {EXAMPLE_IDEAS.map((ex) => (
            <button
              key={ex}
              onClick={() => setIdea(ex)}
              className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-400 hover:text-white px-3 py-1.5 rounded-lg transition-all"
            >
              {ex}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            className="btn-primary flex items-center gap-2"
            onClick={handleGenerate}
            disabled={loading || !idea.trim()}
          >
            <Zap size={16} />
            {loading ? 'Generating…' : 'Generate Blueprint'}
          </button>
          {blueprint && (
            <button
              className="btn-ghost flex items-center gap-2"
              onClick={() => exportPDF(blueprint, idea)}
            >
              <Download size={15} />
              Download PDF
            </button>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-900/40 border border-red-700 rounded-xl px-5 py-4 text-red-300 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && <Loader text="IBM Granite is crafting your blueprint…" />}

      {/* Results */}
      {blueprint && !loading && (
        <AnimatePresence mode="wait">
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <TabPanel tabs={TABS} active={activeTab} onChange={setActiveTab} />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      )}
    </main>
  )
}
