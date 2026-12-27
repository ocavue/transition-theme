import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 26
const DOTS = 720
const GROW_RATIO = 0.42
const DURATION = 1100

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function createCircle(x: number, y: number, radius: number): string {
  const r = radius.toFixed(1)
  const right = (2 * radius).toFixed(1)
  const left = (-2 * radius).toFixed(1)
  return `M${(x - radius).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 1 ${right} 0a${r} ${r} 0 1 1 ${left} 0Z`
}

export function halftoneWave({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const size = Math.sqrt((2 * width * height) / DOTS)
  const columns = Math.ceil(width / size) + 1
  const rows = Math.ceil(height / (size / 2)) + 1

  const getPath = (progress: number) => {
    const dots = Array.from({ length: columns * rows }, (_, i) => {
      const row = Math.floor(i / columns)
      const x = ((i % columns) + (row % 2) / 2) * size
      const y = (row * size) / 2
      const distance = 0.85 * (x / width) + 0.15 * (y / height)
      const start = Math.min(distance, 1) * (1 - GROW_RATIO)
      const grown = getProgress(progress, start, start + GROW_RATIO)
      return createCircle(x, y, 0.52 * size * grown)
    })
    return dots.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
