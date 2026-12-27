import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 50
const COLUMNS = 8
const ROWS = 5
const SHRINK_RATIO = 0.27
const OVERLAP = 0.6
const DURATION = 1200

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function createRect(
  x: number,
  y: number,
  width: number,
  height: number,
): string {
  return `M${x.toFixed(1)} ${y.toFixed(1)}h${width.toFixed(1)}v${height.toFixed(1)}h${(-width).toFixed(1)}Z`
}

function getSpiral(): Array<[column: number, row: number]> {
  const cells: Array<[column: number, row: number]> = []
  const seen = new Set<string>()
  let column = 0
  let row = 0
  let stepX = 1
  let stepY = 0

  while (cells.length < COLUMNS * ROWS) {
    cells.push([column, row])
    seen.add(`${column},${row}`)
    const nextColumn = column + stepX
    const nextRow = row + stepY
    const blocked =
      nextColumn < 0 ||
      nextColumn >= COLUMNS ||
      nextRow >= ROWS ||
      seen.has(`${nextColumn},${nextRow}`)
    if (blocked) [stepX, stepY] = [-stepY, stepX]
    column += stepX
    row += stepY
  }

  return cells
}

export function tileImplosion({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const cells = getSpiral()
  const cellWidth = width / COLUMNS
  const cellHeight = height / ROWS

  const getPath = (progress: number) => {
    const tiles = cells.map(([column, row], i) => {
      const start = (i / (cells.length - 1)) * (1 - SHRINK_RATIO)
      const shrunk = getProgress(progress, start, start + SHRINK_RATIO) ** 3
      const overlap = shrunk ? 0 : OVERLAP
      const tileWidth = cellWidth * (1 - shrunk) + 2 * overlap
      const tileHeight = cellHeight * (1 - shrunk) + 2 * overlap
      return createRect(
        (column + 0.5) * cellWidth - tileWidth / 2,
        (row + 0.5) * cellHeight - tileHeight / 2,
        tileWidth,
        tileHeight,
      )
    })
    return tiles.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    zIndex: 1,
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { old: { keyframes, duration: DURATION, easing: 'linear' } }
}
