import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 50
const BUBBLES = 54
const POP_RATIO = 0.18
const DURATION = 1200

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeOutBack(progress: number): number {
  return 1 + 2.7 * (progress - 1) ** 3 + 1.7 * (progress - 1) ** 2
}

function createCircle(x: number, y: number, radius: number): string {
  const r = radius.toFixed(1)
  const right = (2 * radius).toFixed(1)
  const left = (-2 * radius).toFixed(1)
  return `M${(x - radius).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 1 ${right} 0a${r} ${r} 0 1 1 ${left} 0Z`
}

export function bubblePop({ width, height }: AnimationGeometry): AnimationSpec {
  const columns = Math.max(Math.round(Math.sqrt((BUBBLES * width) / height)), 1)
  const rows = Math.ceil(BUBBLES / columns)
  const cellWidth = width / columns
  const cellHeight = height / rows
  const cellRadius = Math.hypot(cellWidth, cellHeight) / 2
  const bubbles = Array.from({ length: columns * rows }, (_, i) => ({
    x: ((i % columns) + 0.25 + 0.5 * Math.random()) * cellWidth,
    y: (Math.floor(i / columns) + 0.25 + 0.5 * Math.random()) * cellHeight,
    radius: cellRadius * (1.5 + 1.3 * Math.random() ** 2),
    delay: Math.random() * (1 - POP_RATIO),
  }))

  const getPath = (progress: number) => {
    const circles = bubbles.map(({ x, y, radius, delay }) => {
      const popped = getProgress(progress, delay, delay + POP_RATIO)
      return createCircle(x, y, radius * easeOutBack(popped))
    })
    return circles.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
