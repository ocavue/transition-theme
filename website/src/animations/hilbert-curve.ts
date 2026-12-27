import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 84
const SIZE = 8
const SEGMENTS = SIZE * SIZE - 1
const DRAW_RATIO = 0.75
const DURATION = 1700

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createRect(
  x: number,
  y: number,
  width: number,
  height: number,
): string {
  return `M${x.toFixed(1)} ${y.toFixed(1)}h${width.toFixed(1)}v${height.toFixed(1)}h${(-width).toFixed(1)}Z`
}

function getCell(index: number): Point {
  let x = 0
  let y = 0
  let rest = index
  for (let size = 1; size < SIZE; size *= 2) {
    const right = Math.floor(rest / 2) % 2
    const down = (rest + right) % 2
    if (down === 0) {
      if (right === 1) {
        x = size - 1 - x
        y = size - 1 - y
      }
      ;[x, y] = [y, x]
    }
    x += size * right
    y += size * down
    rest = Math.floor(rest / 4)
  }
  return [x + 0.5, y + 0.5]
}

export function hilbertCurve({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const cellWidth = width / SIZE
  const cellHeight = height / SIZE

  const createSegment = (i: number, head: number, thickness: number) => {
    const drawn = Math.min(Math.max(head - i, 0), 1)
    const [startX, startY] = getCell(i)
    const [endX, endY] = getCell(i + 1)
    const x = startX + (endX - startX) * drawn
    const y = startY + (endY - startY) * drawn
    const size = drawn ? thickness : 0
    return createRect(
      (Math.min(startX, x) - size / 2) * cellWidth,
      (Math.min(startY, y) - size / 2) * cellHeight,
      (Math.abs(x - startX) + size) * cellWidth,
      (Math.abs(y - startY) + size) * cellHeight,
    )
  }

  const getPath = (progress: number) => {
    const head = getProgress(progress, 0, DRAW_RATIO) * SEGMENTS
    const thickness = 0.3 + 0.74 * easeInOut(getProgress(progress, 0.72, 1))
    return Array.from({ length: SEGMENTS }, (_, i) => {
      return createSegment(i, head, thickness)
    }).join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
