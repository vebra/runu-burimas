/** Runos padėtis kortelėje: tiesi arba apversta */
export type RuneOrientation = 'upright' | 'reversed'

/** Vieno kortelės dydžio Tailwind klasės */
export interface RuneCardSizeClasses {
  width: string
  height: string
  symbol: string
  name: string
  /** Akmens pločio klasė ir didžiausias jo plotis pikseliais (nuotraukos dydžiui parinkti) */
  stone: string
  stoneWidth: number
}

/** Atskleidimo pliūpsnio dalelė */
export interface RuneParticle {
  id: number
  angle: number
  distance: number
  size: number
  delay: number
  duration: number
}

/** Atskleistos kortelės kibirkštis */
export interface RuneSparkle {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

// Generate particles for burst effect
export const generateParticles = (count: number): RuneParticle[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: (i / count) * 360,
    distance: 80 + Math.random() * 60,
    size: 3 + Math.random() * 4,
    delay: Math.random() * 0.1,
    duration: 0.6 + Math.random() * 0.4,
  }))
}

// Generate sparkles for ambient effect
export const generateSparkles = (count: number): RuneSparkle[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 3,
    delay: Math.random() * 2,
    duration: 1 + Math.random() * 1,
  }))
}

/** Kortelės dydžių klasės pagal `size` savybę */
export const runeCardSizes: Record<'sm' | 'md' | 'lg', RuneCardSizeClasses> = {
  sm: { width: 'w-24', height: 'h-36', symbol: 'text-4xl', name: 'text-xs', stone: 'w-16', stoneWidth: 64 },
  md: { width: 'w-28 md:w-36', height: 'h-44 md:h-52', symbol: 'text-5xl md:text-6xl', name: 'text-sm md:text-base', stone: 'w-20 md:w-24', stoneWidth: 96 },
  lg: { width: 'w-32 md:w-40', height: 'h-48 md:h-56', symbol: 'text-6xl md:text-7xl', name: 'text-base md:text-lg', stone: 'w-24 md:w-28', stoneWidth: 112 },
}
