import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 40
const GROW_RATIO = 0.68
const DISCS = [
  { x: 0.12, y: 0.2, delay: 0 },
  { x: 0.86, y: 0.3, delay: 0.08 },
  { x: 0.45, y: 0.95, delay: 0.16 },
  { x: 0.7, y: 0.75, delay: 0.24 },
  { x: 0.3, y: 0.55, delay: 0.32 },
]
const DURATION = 1500

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createCircle(x: number, y: number, radius: number): string {
  const r = radius.toFixed(1)
  const right = (2 * radius).toFixed(1)
  const left = (-2 * radius).toFixed(1)
  return `M${(x - radius).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 1 ${right} 0a${r} ${r} 0 1 1 ${left} 0Z`
}

export function xorDiscs({ width, height }: AnimationGeometry): AnimationSpec {
  const getPath = (progress: number) => {
    const discs = DISCS.map((disc) => {
      const x = disc.x * width
      const y = disc.y * height
      const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
      const grown = getProgress(progress, disc.delay, disc.delay + GROW_RATIO)
      return createCircle(x, y, 1.02 * reach * easeInOut(grown))
    })
    return discs.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path(evenodd, "${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
