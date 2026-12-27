import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 72
const CARD_SCALE = 0.16
const MOVE_RATIO = 0.46
const DURATION = 1300

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeOutBack(progress: number): number {
  return 1 + 1.9 * (progress - 1) ** 3 + 0.9 * (progress - 1) ** 2
}

/**
 * Returns the matrix that moves the corners of a box to four points. The points
 * start at the top left corner and go clockwise.
 */
function getMatrix(
  width: number,
  height: number,
  [x0, y0]: Point,
  [x1, y1]: Point,
  [x2, y2]: Point,
  [x3, y3]: Point,
): string {
  const sumX = x0 - x1 + x2 - x3
  const sumY = y0 - y1 + y2 - y3
  const divisor = (x1 - x2) * (y3 - y2) - (x3 - x2) * (y1 - y2)
  const g = (sumX * (y3 - y2) - (x3 - x2) * sumY) / divisor
  const h = ((x1 - x2) * sumY - sumX * (y1 - y2)) / divisor
  const values = [
    [(x1 - x0 + g * x1) / width, (y1 - y0 + g * y1) / width, 0, g / width],
    [(x3 - x0 + h * x3) / height, (y3 - y0 + h * y3) / height, 0, h / height],
    [0, 0, 1, 0],
    [x0, y0, 0, 1],
  ]
  return `matrix3d(${values
    .flat()
    .map((value) => value.toFixed(7))
    .join(', ')})`
}

export function cornerPin({ width, height }: AnimationGeometry): AnimationSpec {
  const getCorner = (
    x: number,
    y: number,
    delay: number,
    progress: number,
  ): Point => {
    const moved = easeOutBack(getProgress(progress, delay, delay + MOVE_RATIO))
    const scale = CARD_SCALE + (1 - CARD_SCALE) * moved
    return [
      width / 2 + (x - width / 2) * scale,
      height / 2 + (y - height / 2) * scale,
    ]
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => {
    const progress = i / STEPS
    return {
      transformOrigin: '0 0',
      opacity: progress ? 1 : 0,
      transform: getMatrix(
        width,
        height,
        getCorner(0, 0, 0.27, progress),
        getCorner(width, 0, 0.15, progress),
        getCorner(width, height, 0.51, progress),
        getCorner(0, height, 0.39, progress),
      ),
      easing: 'steps(1, end)',
    }
  })
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
