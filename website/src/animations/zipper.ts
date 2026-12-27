import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 44
const TEETH = 22
const OPEN_RATIO = 0.45
const OVERLAP = 0.8
const DURATION = 1300

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

export function zipper({ width, height }: AnimationGeometry): AnimationSpec {
  const toothWidth = width / TEETH
  const toothHeight = Math.max(5, 0.045 * height)

  const getEdge = (side: -1 | 1, progress: number) => {
    const corners = Array.from({ length: 2 * TEETH }, (_, i): Point => {
      const tooth = Math.floor(i / 2)
      const x = (tooth + (i % 2 ? 0.88 : 0.12)) * toothWidth
      const start = (x / width) * (1 - OPEN_RATIO)
      const closed = getProgress(progress, start, start + OPEN_RATIO)
      const gap = 0.62 * height * easeInOut(1 - closed) - OVERLAP
      const bite = ((tooth % 2 ? 1 : -1) * toothHeight) / 2
      return [x, height / 2 + side * gap + bite]
    })
    const first = corners.at(0)?.[1] ?? 0
    const last = corners.at(-1)?.[1] ?? 0
    return [[0, first], ...corners, [width, last]] satisfies Point[]
  }

  const getPath = (progress: number) => {
    const top = getEdge(-1, progress).reverse()
    const bottom = getEdge(1, progress)
    return (
      createPolygon([[0, -height], [width, -height], ...top]) +
      createPolygon([...bottom, [width, 2 * height], [0, 2 * height]])
    )
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
