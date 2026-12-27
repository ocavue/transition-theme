import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 40
const POINTS = 210
const DRIPS = 15
const DURATION = 1200

export function paintDrip({ width, height }: AnimationGeometry): AnimationSpec {
  const lengths = Array.from({ length: DRIPS }, () => {
    return (0.12 + 0.42 * Math.random()) * height
  })

  const getEdge = (u: number, progress: number) => {
    const drip = Math.min(Math.floor(u * DRIPS), DRIPS - 1)
    const side = ((u * DRIPS - drip) * 2 - 1) / 0.72
    const roundness = Math.sqrt(Math.max(1 - side ** 4, 0))
    const growth = Math.min(progress / 0.45, 1)
    const level = -0.34 + 1.4 * progress ** 1.5 + 0.02 * Math.sin(9 * u)
    return level * height + roundness * growth * (lengths[drip] ?? 0)
  }

  const getPath = (progress: number) => {
    const edge = Array.from({ length: POINTS + 1 }, (_, i) => {
      const u = 1 - i / POINTS
      const y = getEdge(u, progress)
      return `L${(u * width).toFixed(1)} ${y.toFixed(1)}`
    })
    return `M0 ${-height}L${width} ${-height}${edge.join('')}Z`
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
