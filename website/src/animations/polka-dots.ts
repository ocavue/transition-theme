import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 30
const DOTS = 126
const GROW_RATIO = 0.5
const DURATION = 900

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

export function polkaDots({ width, height }: AnimationGeometry): AnimationSpec {
  const columns = Math.max(Math.round(Math.sqrt((DOTS * width) / height)), 1)
  const rows = Math.ceil(DOTS / columns)
  const cellWidth = width / columns
  const cellHeight = height / rows
  const radius = 0.52 * Math.hypot(cellWidth, cellHeight)
  const reach = Math.hypot(width, height) / 2

  const getPath = (progress: number) => {
    const dots = Array.from({ length: columns * rows }, (_, i) => {
      const x = ((i % columns) + 0.5) * cellWidth
      const y = (Math.floor(i / columns) + 0.5) * cellHeight
      const distance = Math.hypot(x - width / 2, y - height / 2) / reach
      const start = distance * (1 - GROW_RATIO)
      const grown = getProgress(progress, start, start + GROW_RATIO)
      return createCircle(x, y, radius * easeInOut(grown))
    })
    return dots.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
