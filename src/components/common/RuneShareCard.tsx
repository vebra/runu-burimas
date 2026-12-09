import { useState } from 'react'
import { Download, Share2 } from 'lucide-react'
import { Button } from './Button'
import { useToast } from '../../hooks/useToast'
import { trackShare } from '../../lib/analytics'
import type { Rune } from '../../types/database'

/** Kortelių failai aplanke public/korteles/ – eilės tvarka pagal runos poziciją (1–24) */
const CARD_SLUGS = [
  'fehu', 'uruz', 'thurisaz', 'ansuz', 'raidho', 'kenaz', 'gebo', 'wunjo',
  'hagalaz', 'nauthiz', 'isa', 'jera', 'eihwaz', 'perthro', 'algiz', 'sowilo',
  'tiwaz', 'berkano', 'ehwaz', 'mannaz', 'laguz', 'ingwaz', 'dagaz', 'othala',
] as const

const SHARE_LINKS = {
  daily: 'https://www.runes.lt/dienos-runa',
  library: 'https://www.runes.lt/biblioteka',
} as const

interface RuneShareCardProps {
  rune: Pick<Rune, 'name' | 'meaning' | 'position'>
  /** Kur rodoma – nuo to priklauso dalinimosi tekstas ir GA įvykio pavadinimas */
  source: keyof typeof SHARE_LINKS
  /** Tik mygtukai, be kortelės peržiūros (ankštoms vietoms, pvz. modaliniam langui) */
  compact?: boolean
  className?: string
}

function cardBase(position: number): string | null {
  const slug = CARD_SLUGS[position - 1]
  return slug ? `/korteles/${String(position).padStart(2, '0')}-${slug}` : null
}

/** Paruošta runos kortelė (1080×1350): atsisiųsti arba pasidalinti ja, kur naršyklė tai leidžia */
export function RuneShareCard({ rune, source, compact = false, className = '' }: RuneShareCardProps) {
  const toast = useToast()
  const [busy, setBusy] = useState(false)

  const base = cardBase(rune.position)
  if (!base) return null

  const imageUrl = `${base}.jpg`
  const fileName = `runa-${CARD_SLUGS[rune.position - 1]}.jpg`

  // Dalinimasis failais veikia tik dalyje naršyklių (daugiausia telefonuose)
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof navigator.canShare === 'function'

  const download = () => {
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    link.remove()
    trackShare(`rune_card_download_${source}`)
  }

  const share = async () => {
    setBusy(true)
    try {
      const response = await fetch(imageUrl)
      if (!response.ok) throw new Error(`Kortelė nerasta: ${response.status}`)
      const file = new File([await response.blob()], fileName, { type: 'image/jpeg' })

      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Runa ${rune.name}`,
          text:
            source === 'daily'
              ? `Mano šios dienos runa – ${rune.name}. Ištrauk savo: ${SHARE_LINKS.daily}`
              : `Runa ${rune.name} – ${rune.meaning}. Visos 24 runos: ${SHARE_LINKS.library}`,
        })
        trackShare(`rune_card_share_${source}`)
      } else {
        toast.error('Ši naršyklė neleidžia dalintis paveikslėliu – atsisiųskite jį')
      }
    } catch (err) {
      // Lankytojas pats uždarė dalinimosi langą – tai ne klaida
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        toast.error('Nepavyko pasidalinti kortele')
      }
    }
    setBusy(false)
  }

  const buttons = (
    <div className={`flex flex-col gap-3 sm:flex-row ${compact ? '' : 'sm:justify-start'}`}>
      {canShare && (
        <Button onClick={share} variant="gold" size="md" loading={busy} disabled={busy} className={compact ? 'flex-1' : ''}>
          {!busy && <Share2 className="h-5 w-5" aria-hidden="true" />}
          Dalintis runa
        </Button>
      )}
      <Button onClick={download} variant={canShare ? 'secondary' : 'gold'} size="md" disabled={busy} className={compact ? 'flex-1' : ''}>
        <Download className="h-5 w-5" aria-hidden="true" />
        Atsisiųsti kortelę
      </Button>
    </div>
  )

  if (compact) return <div className={className}>{buttons}</div>

  return (
    <div
      className={`flex flex-col items-center gap-5 rounded-xl border-2 border-amber-500/40 bg-linear-to-br from-amber-900/20 to-purple-900/20 p-5 sm:flex-row sm:gap-7 sm:p-6 ${className}`}
      style={{ boxShadow: '0 0 30px rgba(217, 119, 6, 0.15)' }}
    >
      <img
        src={`${base}-maza.webp`}
        width={432}
        height={540}
        loading="lazy"
        decoding="async"
        alt={`Runos ${rune.name} kortelė su jos ženklu, reikšme ir raktažodžiais`}
        className="w-40 shrink-0 rounded-lg border border-amber-500/30 shadow-xl shadow-black/50 sm:w-36"
      />
      <div className="text-center sm:text-left">
        <h3 className="font-cinzel text-lg font-bold text-amber-300 sm:text-xl">{rune.name} kortelė</h3>
        <p className="mt-2 mb-5 max-w-md text-sm text-gray-300 sm:text-base">
          Išsisaugok šios runos kortelę telefone arba pasidalink ja su draugais ir savo istorijoje.
        </p>
        {buttons}
      </div>
    </div>
  )
}
