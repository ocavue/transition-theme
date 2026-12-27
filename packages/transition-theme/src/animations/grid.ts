import type { Point } from './path.ts'

export interface Grid {
  /**
   * The centers of the cells.
   */
  centers: Point[]
  cellWidth: number
  cellHeight: number
}

/**
 * Splits an area into about `count` cells that are close to square.
 *
 * @internal
 */
export function createGrid(width: number, height: number, count: number): Grid {
  const columns = Math.max(Math.round(Math.sqrt((count * width) / height)), 1)
  const rows = Math.ceil(count / columns)
  const cellWidth = width / columns
  const cellHeight = height / rows
  const centers = Array.from({ length: columns * rows }, (_, i): Point => [
    ((i % columns) + 0.5) * cellWidth,
    (Math.floor(i / columns) + 0.5) * cellHeight,
  ])
  return { centers, cellWidth, cellHeight }
}
