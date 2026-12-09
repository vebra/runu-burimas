import stone192 from '../../assets/runos-akmuo-192.webp'
import stone384 from '../../assets/runos-akmuo-384.webp'

/** Akmens nuotraukos kraštinių santykis (plotis / aukštis) */
const STONE_RATIO = '384 / 483'

/**
 * Ta pati akmens nuotrauka pasukama ir apverčiama, kad šalia gulintys akmenys neatrodytų vienodi.
 * Variantas parenkamas pagal runos numerį, todėl ta pati runa visada guli ant to paties akmens.
 */
const STONE_VARIANTS = ['none', 'scaleX(-1)', 'rotate(180deg)', 'rotate(180deg) scaleX(-1)']

interface RuneStoneProps {
  /** Runos simbolis. Be jo rodomas tuščias (dar neatverstas) akmuo. */
  symbol?: string
  /** Runos numeris (1–24) – pagal jį parenkamas akmens variantas */
  position?: number
  reversed?: boolean
  /** Ryškesnis švytėjimas, pvz. užvedus pelę */
  glow?: boolean
  /** Atvaizduojamas plotis CSS pikseliais – naršyklė pagal jį pasirenka nuotraukos dydį */
  width?: number
  /** Dydį nustato plotis: nurodykite `w-*` klasę */
  className?: string
}

/** Runų akmuo: akmens nuotrauka su „išraižyta" švytinčia runa. */
export function RuneStone({ symbol, position = 0, reversed = false, glow = false, width = 96, className = '' }: RuneStoneProps) {
  return (
    <span
      className={`rune-stone relative inline-block shrink-0 ${className}`}
      style={{ aspectRatio: STONE_RATIO }}
      aria-hidden="true"
    >
      <img
        src={stone192}
        srcSet={`${stone192} 192w, ${stone384} 384w`}
        sizes={`${width}px`}
        width={384}
        height={483}
        alt=""
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full select-none"
        style={{
          transform: STONE_VARIANTS[position % STONE_VARIANTS.length],
          filter: symbol
            ? 'drop-shadow(0 6px 10px rgba(0, 0, 0, 0.55))'
            : 'drop-shadow(0 6px 10px rgba(0, 0, 0, 0.55)) brightness(0.8)',
        }}
      />
      {symbol && (
        <span
          className={`rune-stone-glyph ${reversed ? 'rune-stone-glyph--reversed' : ''} ${glow ? 'rune-stone-glyph--glow' : ''}`}
        >
          {symbol}
        </span>
      )}
    </span>
  )
}
