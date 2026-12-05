import { useState } from 'react'
import { Download, Share2 } from 'lucide-react'
import { Button } from '../common/Button'
import { useToast } from '../../hooks/useToast'
import { trackShare } from '../../lib/analytics'
import { renderYearSheet, type YearSheetMonth } from '../../utils/yearSheet'

interface YearSheetActionsProps {
  year: number
  months: YearSheetMonth[]
}

/** Metų lapo mygtukai: atsisiųsti paveikslėlį arba pasidalinti juo (kur naršyklė tai leidžia) */
export function YearSheetActions({ year, months }: YearSheetActionsProps) {
  const toast = useToast()
  const [busy, setBusy] = useState<'download' | 'share' | null>(null)

  const createFile = async () =>
    new File([await renderYearSheet(year, months)], `runu-metai-${year}.png`, { type: 'image/png' })

  // Dalinimasis failais veikia tik dalyje naršyklių (daugiausia telefonuose)
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof navigator.canShare === 'function'

  const download = async () => {
    setBusy('download')
    try {
      const url = URL.createObjectURL(await createFile())
      const link = document.createElement('a')
      link.href = url
      link.download = `runu-metai-${year}.png`
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      trackShare('year_sheet_download')
    } catch {
      toast.error('Nepavyko sukurti metų lapo')
    }
    setBusy(null)
  }

  const share = async () => {
    setBusy('share')
    try {
      const file = await createFile()
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Mano ${year} metų runos`,
          text: `Mano ${year} metų runos – po vieną kiekvienam mėnesiui. Ištrauk savo: https://www.runes.lt/metu-runos`,
        })
        trackShare('year_sheet_share')
      } else {
        toast.error('Ši naršyklė neleidžia dalintis paveikslėliu – atsisiųskite jį')
      }
    } catch (err) {
      // Lankytojas pats uždarė dalinimosi langą – tai ne klaida
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        toast.error('Nepavyko pasidalinti metų lapu')
      }
    }
    setBusy(null)
  }

  return (
    <div
      className="rounded-xl border-2 border-amber-500/40 bg-linear-to-br from-amber-900/20 to-purple-900/20 p-5 text-center sm:p-7"
      style={{ boxShadow: '0 0 30px rgba(217, 119, 6, 0.15)' }}
    >
      <h3 className="font-cinzel text-lg font-bold text-amber-300 sm:text-xl">Tavo {year} metų lapas</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-300 sm:text-base">
        Visos 12 runų viename paveikslėlyje – išsisaugok telefone, atsispausdink arba pasidalink su draugais.
      </p>
      <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button onClick={download} variant="gold" size="lg" loading={busy === 'download'} disabled={busy !== null}>
          {busy !== 'download' && <Download className="h-5 w-5" aria-hidden="true" />}
          Atsisiųsti metų lapą
        </Button>
        {canShare && (
          <Button onClick={share} variant="secondary" size="lg" loading={busy === 'share'} disabled={busy !== null}>
            {busy !== 'share' && <Share2 className="h-5 w-5" aria-hidden="true" />}
            Dalintis
          </Button>
        )}
      </div>
    </div>
  )
}
