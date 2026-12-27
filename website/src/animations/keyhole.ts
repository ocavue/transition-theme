import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 50
const DURATION = 1500

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeOutBack(progress: number): number {
  return 1 + 2.7 * (progress - 1) ** 3 + 1.7 * (progress - 1) ** 2
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

function createCircle(x: number, y: number, radius: number): string {
  const r = radius.toFixed(1)
  const right = (2 * radius).toFixed(1)
  const left = (-2 * radius).toFixed(1)
  return `M${(x - radius).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 1 ${right} 0a${r} ${r} 0 1 1 ${left} 0Z`
}

export function keyhole({ width, height }: AnimationGeometry): AnimationSpec {
  const x = width / 2
  const y = 0.42 * height
  const radius = 0.13 * height
  const fullScale = (1.01 * Math.hypot(x, height - y)) / radius

  const getScale = (progress: number) => {
    if (progress < 0.5) return easeOutBack(getProgress(progress, 0, 0.2))
    return fullScale ** (getProgress(progress, 0.5, 1) ** 1.4)
  }

  const getPath = (progress: number) => {
    const size = radius * getScale(progress)
    return (
      createCircle(x, y, size) +
      createPolygon([
        [x - 0.42 * size, y],
        [x + 0.42 * size, y],
        [x + 0.95 * size, y + 2.7 * size],
        [x - 0.95 * size, y + 2.7 * size],
      ])
    )
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
