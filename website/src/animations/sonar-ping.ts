import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 44
const PING_DELAYS = [0, 0.11, 0.22]
const PING_RATIO = 0.5
const DISC_DELAY = 0.35
const DURATION = 1200

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createArcs(
  x: number,
  y: number,
  radius: number,
  sweep: 0 | 1,
): string {
  const r = radius.toFixed(1)
  const right = (2 * radius).toFixed(1)
  const left = (-2 * radius).toFixed(1)
  return `M${(x - radius).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 ${sweep} ${right} 0a${r} ${r} 0 1 ${sweep} ${left} 0Z`
}

export function sonarPing({
  width,
  height,
  x,
  y,
}: AnimationGeometry): AnimationSpec {
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const thickness = Math.max(2, 0.012 * reach)

  const getPath = (progress: number) => {
    const rings = PING_DELAYS.map((delay) => {
      const grown = getProgress(progress, delay, delay + PING_RATIO)
      const radius = 1.05 * reach * grown ** 0.8
      const inner = Math.max(radius - thickness, 0)
      return createArcs(x, y, radius, 1) + createArcs(x, y, inner, 0)
    })
    const disc = easeInOut(getProgress(progress, DISC_DELAY, 1))
    return rings.join('') + createArcs(x, y, 1.02 * reach * disc, 1)
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
