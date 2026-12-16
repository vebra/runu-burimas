import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useJsonLd, useSEO } from '../hooks/useSEO'
import { EmptySearchResults } from '../components/common/EmptyState'
import { AboutRunes } from '../components/library/AboutRunes'
import { AettFilters } from '../components/library/AettFilters'
import { RuneGridCard } from '../components/library/RuneGridCard'
import { RuneDetailModal } from '../components/library/RuneDetailModal'
import { RuneMeanings } from '../components/library/RuneMeanings'
import { runeTermsJsonLd } from '../components/library/libraryData'
import { IS_PRERENDER } from '../lib/prerender'
import { useRunes, useFavorites } from '../hooks/useRunes'
import type { Rune } from '../types/database'

export function RuneLibrary() {
  useSEO({
    title: 'Runų Biblioteka',
    description: 'Pilna Elder Futhark runų biblioteka — 24 runos su reikšmėmis, interpretacijomis, raktiniais žodžiais ir elementais. Išmokite runų simbolius.',
    keywords: 'runų reikšmės, Elder Futhark runos, 24 runos, runų simboliai, runų interpretacija, vikingų runos, runų abėcėlė, futhark',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Elder Futhark Runų Biblioteka',
      description: 'Pilna 24 Elder Futhark runų kolekcija su reikšmėmis ir interpretacijomis.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
      about: {
        '@type': 'Thing',
        name: 'Elder Futhark',
        description: 'Seniausia žinoma runų abėcėlė, naudota nuo 2-8 amžiaus.',
      },
    },
  })
  const { user } = useAuth()
  const { runes, loading } = useRunes()
  const { fetchFavorites, toggleFavorite, isFavorite } = useFavorites()

  const [filterAett, setFilterAett] = useState<string | null>(null)
  const [revealedRunes, setRevealedRunes] = useState<Set<string>>(new Set())
  const [selectedRune, setSelectedRune] = useState<Rune | null>(null)
  // Statiniame HTML aprašymas išskleistas, kad jo tekstas būtų matomas be JavaScript
  const [showAbout, setShowAbout] = useState(IS_PRERENDER)
  const runeTerms = useMemo(() => (runes.length > 0 ? runeTermsJsonLd(runes) : null), [runes])
  useJsonLd('seo-jsonld-runes', runeTerms)

  useEffect(() => {
    if (user) {
      fetchFavorites(user.id)
    }
    // Paleidžiama tik pasikeitus naudotojui; fetchFavorites kuriama iš naujo kiekvieno atvaizdavimo metu
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  const filteredRunes = useMemo(() => {
    return runes.filter(rune => {
      const matchesAett = filterAett === null || rune.aett === filterAett
      return matchesAett
    })
  }, [runes, filterAett])

  const aetts = useMemo(() => {
    const unique = new Set(runes.map(r => r.aett).filter(Boolean))
    return Array.from(unique) as string[]
  }, [runes])

  const handleToggleFavorite = async (runeId: string) => {
    if (!user) return
    try {
      await toggleFavorite(user.id, runeId)
    } catch {
      // Error handled silently
    }
  }

  const revealRune = (runeId: string) => {
    setRevealedRunes(prev => new Set(prev).add(runeId))
  }

  const isRevealed = (runeId: string) => revealedRunes.has(runeId)

  if (loading) {
    return (
      <div className="min-h-[calc(100svh-4rem)] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '896px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '3rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
        >
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white">
            Runų Biblioteka
          </h1>
          <p className="text-gray-400 text-lg">
            24 Elder Futhark runos • Paspausk ant runos, kad atskleistum
          </p>
          <Link
            to="/runu-skaitymo-gidas"
            className="text-base font-medium text-amber-300 underline decoration-amber-500/50 underline-offset-4 transition-colors hover:text-amber-200"
          >
            Pirmą kartą? Skaitykite nemokamą runų skaitymo gidą
          </Link>
        </motion.div>

        {/* Apie runas */}
        <AboutRunes showAbout={showAbout} onToggle={() => setShowAbout(!showAbout)} />

        {/* Filtrai */}
        <AettFilters aetts={aetts} filterAett={filterAett} onChange={setFilterAett} />

        {filteredRunes.length === 0 ? (
          <EmptySearchResults />
        ) : (
          /* Runų grid */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-6 justify-items-center"
          >
            {filteredRunes.map((rune, index) => (
              <RuneGridCard
                key={rune.id}
                rune={rune}
                index={index}
                isRevealed={isRevealed(rune.id)}
                onReveal={() => revealRune(rune.id)}
                onSelect={() => setSelectedRune(rune)}
              />
            ))}
          </motion.div>
        )}

        {/* Visų runų reikšmės tekstu – rodomos nepriklausomai nuo pasirinkto filtro */}
        <RuneMeanings runes={runes} />

        {/* Detali runos informacija */}
        <AnimatePresence>
          {selectedRune && (
            <RuneDetailModal
              rune={selectedRune}
              canFavorite={Boolean(user)}
              isFavorite={isFavorite(selectedRune.id)}
              onToggleFavorite={() => handleToggleFavorite(selectedRune.id)}
              onClose={() => setSelectedRune(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
