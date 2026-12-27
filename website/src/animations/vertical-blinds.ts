import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 36
const SLATS = 12
const OPEN_RATIO = 0.45
const OVERLAP = 1.5
const DURATION = 1000

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

export function verticalBlinds({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const slatWidth = width / SLATS

  const getPath = (progress: number) => {
    const slats = Array.from({ length: SLATS }, (_, i) => {
      const start = (i / (SLATS - 1)) * (1 - OPEN_RATIO)
      const opened = getProgress(progress, start, start + OPEN_RATIO)
      const open = (slatWidth + OVERLAP) * easeInOut(opened)
      const left = (i + 0.5) * slatWidth - open / 2
      return `M${left.toFixed(1)} 0h${open.toFixed(1)}v${height}h${(-open).toFixed(1)}Z`
    })
    return slats.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
