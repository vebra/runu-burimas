import type { ReactNode } from 'react'

export type FeatureDiagramKind =
  | 'daily'
  | 'yesNo'
  | 'three'
  | 'horoscope'
  | 'journal'
  | 'year'
  | 'fiveCross'
  | 'sevenMap'
  | 'love'
  | 'celticCross'
  | 'library'
  | 'converter'

const STONE = 'rgba(255, 255, 255, 0.95)'
const CARVED = 'rgba(30, 20, 50, 0.6)'
const LINE = { stroke: STONE, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const

/** Akmenėlis: `s` – aukštis, plotis šiek tiek mažesnis (kaip tikro runų akmens) */
function Pebble({ x, y, s, rotate = 0 }: { x: number; y: number; s: number; rotate?: number }) {
  return <ellipse cx={x} cy={y} rx={s * 0.41} ry={s * 0.5} fill={STONE} transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined} />
}

/** Runa ant didelio akmens. Koordinatės – nuo akmens centro. */
function Carving({ x, y, d }: { x: number; y: number; d: string }) {
  return <path d={d} transform={`translate(${x} ${y})`} stroke={CARVED} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
}

const FEHU = 'M-3 8 V-8 M-3 -1 L4 -6 M-3 4 L4 -1'
const ANSUZ = 'M-3 8 V-8 L3 -4 M-3 -3 L3 1'
const TIWAZ = 'M0 8 V-8 M-5 -3 L0 -8 L5 -3'

const DIAGRAMS: Record<FeatureDiagramKind, ReactNode> = {
  // Viena runa ir tekanti saulė
  daily: (
    <>
      <path d="M24 3 V7 M12 7 L14.5 10 M36 7 L33.5 10" {...LINE} />
      <Pebble x={24} y={28} s={30} />
      <Carving x={24} y={28} d={FEHU} />
    </>
  ),
  // Viena runa tarp „taip" ir „ne"
  yesNo: (
    <>
      <path d="M3 25 L6.5 28.5 L11.5 21" {...LINE} />
      <path d="M37 21 L44 28 M44 21 L37 28" {...LINE} />
      <Pebble x={24} y={24} s={26} />
      <Carving x={24} y={24} d={TIWAZ} />
    </>
  ),
  // Trys runos eilėje
  three: (
    <>
      <Pebble x={8.5} y={24} s={17} />
      <Pebble x={24} y={24} s={17} />
      <Pebble x={39.5} y={24} s={17} />
    </>
  ),
  // Runa po mėnuliu ir žvaigždėmis
  horoscope: (
    <>
      <path d="M38 5 a8 8 0 1 0 6 13 a6.5 6.5 0 0 1 -6 -13 Z" fill={STONE} />
      <circle cx={8} cy={8} r={1.4} fill={STONE} />
      <circle cx={21} cy={5} r={1} fill={STONE} />
      <Pebble x={19} y={30} s={26} />
      <Carving x={19} y={30} d={ANSUZ} />
    </>
  ),
  // Atversta knyga su runa
  journal: (
    <>
      <path d="M24 12 C19 8 10 8 5 10 V38 C10 36 19 36 24 40 C29 36 38 36 43 38 V10 C38 8 29 8 24 12 Z M24 12 V40" {...LINE} />
      <path d="M11 30 V16 L17 20 M11 22 L17 26" {...LINE} strokeWidth={1.8} />
      <path d="M30 18 H38 M30 24 H38 M30 30 H35" {...LINE} strokeWidth={1.6} />
    </>
  ),
  // Dvylika runų ratu aplink žvakę
  year: (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        return <Pebble key={i} x={24 + Math.sin(angle) * 18} y={24 - Math.cos(angle) * 18} s={7.5} rotate={i * 30} />
      })}
      <circle cx={24} cy={24} r={3.5} fill={STONE} />
    </>
  ),
  // Penkios runos kryžiumi
  fiveCross: (
    <>
      <Pebble x={24} y={24} s={13} />
      <Pebble x={24} y={8} s={13} />
      <Pebble x={24} y={40} s={13} />
      <Pebble x={9} y={24} s={13} />
      <Pebble x={39} y={24} s={13} />
    </>
  ),
  // Centras ir šešios runos aplink
  sevenMap: (
    <>
      <Pebble x={24} y={24} s={14} />
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i * 60 * Math.PI) / 180
        return <Pebble key={i} x={24 + Math.sin(angle) * 17.5} y={24 - Math.cos(angle) * 17.5} s={10.5} />
      })}
    </>
  ),
  // Penkios runos širdies forma
  love: (
    <>
      <path d="M24 44 C6 30 2 20 6 11 C10 3 20 4 24 12 C28 4 38 3 42 11 C46 20 42 30 24 44 Z" stroke={STONE} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="3 3" fill="none" />
      <Pebble x={13} y={15} s={11.5} />
      <Pebble x={35} y={15} s={11.5} />
      <Pebble x={24} y={24} s={11.5} />
      <Pebble x={17} y={34} s={11.5} />
      <Pebble x={31} y={34} s={11.5} />
    </>
  ),
  // Šešių runų kryžius ir keturių runų stulpelis
  celticCross: (
    <>
      <Pebble x={17} y={8} s={10.5} />
      <Pebble x={17} y={40} s={10.5} />
      <Pebble x={5} y={24} s={10.5} />
      <Pebble x={29} y={24} s={10.5} />
      <Pebble x={17} y={24} s={10.5} />
      <ellipse cx={17} cy={24} rx={6.6} ry={3} fill={STONE} stroke={CARVED} strokeWidth={1} />
      <Pebble x={42} y={6} s={9.5} />
      <Pebble x={42} y={18} s={9.5} />
      <Pebble x={42} y={30} s={9.5} />
      <Pebble x={42} y={42} s={9.5} />
    </>
  ),
  // Trys aettai po aštuonias runas
  library: (
    <>
      {Array.from({ length: 24 }, (_, i) => (
        <Pebble key={i} x={4.5 + (i % 8) * 5.57} y={12 + Math.floor(i / 8) * 12} s={7} />
      ))}
    </>
  ),
  // Raidė virsta runa
  converter: (
    <>
      <text x={9} y={31} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={700} fontSize={19} fill={STONE}>A</text>
      <path d="M18 24 H26 M23 20.5 L26.5 24 L23 27.5" {...LINE} strokeWidth={1.8} />
      <Pebble x={37.5} y={24} s={24} />
      <Carving x={38} y={24} d={ANSUZ} />
    </>
  ),
}

/** Maža schema funkcijos kortelėje: parodo, kiek runų traukiama ir kaip jos išdėstomos. */
export function FeatureDiagram({ kind, className = '' }: { kind: FeatureDiagramKind; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {DIAGRAMS[kind]}
    </svg>
  )
}
