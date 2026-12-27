import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 36
const POINTS = 72
const FAR_POOL_DELAY = 0.12
const DURATION = 1000

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

function createPool(
  x: number,
  y: number,
  radius: number,
  phase: number,
  wobble: number,
): string {
  const points = Array.from({ length: POINTS }, (_, i): Point => {
    const angle = (i / POINTS) * 2 * Math.PI
    const wave =
      0.65 * Math.sin(3 * angle + phase) + 0.35 * Math.sin(5 * angle - phase)
    const r = radius * (1 + wobble * wave)
    return [x + r * Math.cos(angle), y + r * Math.sin(angle)]
  })
  return createPolygon(points)
}

export function liquidPools({
  width,
  height,
  x,
  y,
}: AnimationGeometry): AnimationSpec {
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))

  const getPath = (progress: number) => {
    const wobble = 0.24 - 0.14 * progress
    const near = 1.15 * reach * progress ** 1.6
    const far = 0.8 * reach * getProgress(progress, FAR_POOL_DELAY, 1) ** 1.6
    return (
      createPool(x, y, near, 6 * progress, wobble) +
      createPool(width - x, height - y, far, 6 * progress + 2, wobble)
    )
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
