/**
 * Metų lapas – paveikslėlis su 12 mėnesių runomis, kurį galima atsisiųsti ar pasidalinti.
 * Piešiamas naršyklėje ant <canvas>, todėl nereikia nei serverio, nei papildomų bibliotekų.
 */

export interface YearSheetMonth {
  name: string
  symbol: string
  runeName: string
  reversed: boolean
}

const WIDTH = 1080
const HEIGHT = 1350
const COLUMNS = 3
const MARGIN = 64
const GAP = 22
const GRID_TOP = 300
const GRID_BOTTOM = 110

const CINZEL = 'Cinzel, "Noto Sans Runic", serif'
const RUNIC = '"Noto Sans Runic", "Segoe UI Historic", "Segoe UI Symbol", sans-serif'

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r)
  else ctx.rect(x, y, w, h)
}

function drawBackground(ctx: CanvasRenderingContext2D) {
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT)
  gradient.addColorStop(0, '#0b0717')
  gradient.addColorStop(0.55, '#1b0f36')
  gradient.addColorStop(1, '#0d0a1c')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  // Žvaigždės – išdėstomos pagal formulę, kad lapas kaskart atrodytų vienodai
  for (let i = 0; i < 90; i++) {
    const x = (i * 197.3) % WIDTH
    const y = (i * 331.7) % HEIGHT
    ctx.fillStyle = `rgba(255, 236, 200, ${0.08 + (i % 5) * 0.05})`
    ctx.beginPath()
    ctx.arc(x, y, 1 + (i % 3) * 0.7, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)'
  ctx.lineWidth = 3
  roundedRect(ctx, 24, 24, WIDTH - 48, HEIGHT - 48, 28)
  ctx.stroke()
}

function drawHeader(ctx: CanvasRenderingContext2D, year: number) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  ctx.fillStyle = 'rgba(252, 211, 77, 0.85)'
  ctx.font = `600 28px ${CINZEL}`
  ctx.fillText('MANO METŲ RUNOS', WIDTH / 2, 112)

  ctx.fillStyle = '#ffffff'
  ctx.font = `700 120px ${CINZEL}`
  ctx.fillText(String(year), WIDTH / 2, 226)

  const line = ctx.createLinearGradient(WIDTH / 2 - 200, 0, WIDTH / 2 + 200, 0)
  line.addColorStop(0, 'rgba(217, 119, 6, 0)')
  line.addColorStop(0.5, 'rgba(245, 158, 11, 0.9)')
  line.addColorStop(1, 'rgba(217, 119, 6, 0)')
  ctx.fillStyle = line
  ctx.fillRect(WIDTH / 2 - 200, 254, 400, 3)
}

function drawMonth(ctx: CanvasRenderingContext2D, month: YearSheetMonth, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)'
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.35)'
  ctx.lineWidth = 2
  roundedRect(ctx, x, y, w, h, 20)
  ctx.fill()
  ctx.stroke()

  const centerX = x + w / 2
  ctx.textAlign = 'center'

  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#fbbf24'
  ctx.font = `600 26px ${CINZEL}`
  ctx.fillText(month.name.toUpperCase(), centerX, y + 44)

  // Runos simbolis; apversta runa pasukama 180°
  ctx.save()
  ctx.translate(centerX, y + h / 2 + 6)
  if (month.reversed) ctx.rotate(Math.PI)
  ctx.textBaseline = 'middle'
  ctx.fillStyle = month.reversed ? '#fca5a5' : '#fde68a'
  ctx.shadowColor = 'rgba(245, 158, 11, 0.6)'
  ctx.shadowBlur = 24
  ctx.font = `88px ${RUNIC}`
  ctx.fillText(month.symbol, 0, 0)
  ctx.restore()

  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#f3f4f6'
  ctx.font = `600 24px ${CINZEL}`
  ctx.fillText(month.runeName, centerX, y + h - (month.reversed ? 40 : 24))
  if (month.reversed) {
    ctx.fillStyle = '#f87171'
    ctx.font = `500 17px ${CINZEL}`
    ctx.fillText('apversta', centerX, y + h - 16)
  }
}

/** Nupiešia metų lapą ir grąžina jį kaip PNG paveikslėlį */
export async function renderYearSheet(year: number, months: YearSheetMonth[]): Promise<Blob> {
  // Šriftai turi būti įkelti prieš piešiant – kitaip runos ir lietuviškos raidės būtų nupieštos atsarginiu šriftu
  const sample = months.map((month) => month.name + month.runeName).join('')
  await Promise.all([
    document.fonts.load(`600 26px Cinzel`, sample + String(year)),
    document.fonts.load(`700 120px Cinzel`, String(year)),
    document.fonts.load(`88px "Noto Sans Runic"`, months.map((month) => month.symbol).join('')),
  ]).catch(() => undefined)

  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas nepalaikomas')

  drawBackground(ctx)
  drawHeader(ctx, year)

  const rows = Math.ceil(months.length / COLUMNS)
  const cellWidth = (WIDTH - MARGIN * 2 - GAP * (COLUMNS - 1)) / COLUMNS
  const cellHeight = (HEIGHT - GRID_TOP - GRID_BOTTOM - GAP * (rows - 1)) / rows
  months.forEach((month, index) => {
    const x = MARGIN + (index % COLUMNS) * (cellWidth + GAP)
    const y = GRID_TOP + Math.floor(index / COLUMNS) * (cellHeight + GAP)
    drawMonth(ctx, month, x, y, cellWidth, cellHeight)
  })

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = 'rgba(209, 213, 219, 0.8)'
  ctx.font = `500 24px ${CINZEL}`
  ctx.fillText('www.runes.lt  ·  Runų Būrimas', WIDTH / 2, HEIGHT - 58)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Nepavyko sukurti paveikslėlio'))), 'image/png')
  })
}
