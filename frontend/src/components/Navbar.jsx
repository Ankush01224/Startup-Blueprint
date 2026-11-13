import { Link, useLocation } from 'react-router-dom'
import { Zap, History } from 'lucide-react'

export default function Navbar() {
  const loc = useLocation()
  return (
    <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white">
          <Zap className="text-brand-400" size={22} />
          Blueprint AI
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              loc.pathname === '/' ? 'tab-active' : 'tab-inactive'
            }`}
          >
            Generate
          </Link>
          <Link
            to="/history"
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              loc.pathname === '/history' ? 'tab-active' : 'tab-inactive'
            }`}
          >
            <History size={15} />
            History
          </Link>
        </div>
      </div>
    </nav>
  )
}
