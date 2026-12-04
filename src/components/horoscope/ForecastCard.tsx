import { Star, Lock, Crown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LOCKED_FORECAST_TEXT } from '../../utils/horoscope'
import type { Rune } from '../../types/database'

interface ForecastCardProps {
  icon: typeof Star
  label: string
  sublabel: string
  rune: Rune
  forecast: string
  isPremium: boolean
  color: 'purple' | 'blue' | 'amber'
}

/** Prognozės kortelė; ne Premium nariams turinys uždengiamas ir pakeičiamas bendru tekstu */
export function ForecastCard({ icon: Icon, label, sublabel, rune, forecast, isPremium, color }: ForecastCardProps) {
  const colorMap = {
    purple: { border: 'rgba(147, 51, 234, 0.3)', bg: 'rgba(147, 51, 234, 0.1)', text: 'text-purple-300', icon: 'text-purple-400', badge: 'bg-purple-500/10 border-purple-500/20 text-purple-300' },
    blue: { border: 'rgba(59, 130, 246, 0.3)', bg: 'rgba(59, 130, 246, 0.1)', text: 'text-blue-300', icon: 'text-blue-400', badge: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
    amber: { border: 'rgba(217, 119, 6, 0.3)', bg: 'rgba(217, 119, 6, 0.1)', text: 'text-amber-300', icon: 'text-amber-400', badge: 'bg-amber-500/10 border-amber-500/20 text-amber-300' },
  }
  const c = colorMap[color]

  return (
    <div
      className="bg-gray-800/50 rounded-xl overflow-hidden relative"
      style={{ border: `2px solid ${c.border}`, boxShadow: `0 0 30px ${c.bg}` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between" style={{ padding: '1.25rem 1.5rem', background: `linear-gradient(135deg, ${c.bg}, transparent)` }}>
        <div className="flex items-center gap-2">
          <Icon className={`w-5 h-5 ${c.icon}`} />
          <span className={`${c.text} font-semibold text-sm uppercase tracking-wider`}>{label}</span>
        </div>
        <span className="text-gray-500 text-sm">{sublabel}</span>
      </div>

      {/* Content */}
      <div style={{ padding: '1.5rem' }} className={!isPremium ? 'relative' : ''}>
        <div className="flex items-start gap-5">
          <span
            className={`text-5xl ${c.icon} shrink-0`}
            style={{ textShadow: `0 0 15px ${c.bg}` }}
          >
            {rune.symbol}
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-cinzel font-semibold text-xl mb-1">{rune.name}</h3>
            <p className="text-gray-500 text-sm mb-3">{rune.meaning}</p>
            <p className="text-gray-300 text-base leading-relaxed">{isPremium ? forecast : LOCKED_FORECAST_TEXT}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {rune.keywords.map((kw, i) => (
                <span key={i} className={`px-2.5 py-1 text-xs rounded-full border ${c.badge}`}>
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Premium blur overlay */}
        {!isPremium && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
            style={{
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              background: 'rgba(15, 10, 26, 0.6)',
            }}
          >
            <Lock className="w-8 h-8 text-amber-400 mb-3" />
            <p className="text-white font-semibold text-lg mb-1">Premium Funkcija</p>
            <p className="text-gray-400 text-sm mb-4">Atrakinkite su Premium planu</p>
            <Link
              to="/premium"
              className="inline-flex items-center gap-3 bg-linear-to-r from-amber-600 to-amber-500 text-white font-semibold py-2.5 px-8 text-sm rounded-lg transition-all hover:from-amber-500 hover:to-amber-400"
            >
              <Crown className="w-4 h-4" />
              Gauti Premium
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
