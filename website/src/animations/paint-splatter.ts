import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 48
const COLUMNS = 6
const ROWS = 4
const SPIKES = 40
const DROPS = 4
const SPLASH_RATIO = 0.13
const DURATION = 1300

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

function createSplat(x: number, y: number, size: number, start: number) {
  const spikes = Array.from({ length: SPIKES }, () => {
    return Math.random() < 0.22
      ? 1.15 + 0.55 * Math.random()
      : 0.82 + 0.12 * Math.random()
  })
  const drops = Array.from({ length: DROPS }, () => ({
    angle: 2 * Math.PI * Math.random(),
    distance: 1.7 + 0.9 * Math.random(),
    size: 0.08 + 0.14 * Math.random(),
  }))

  return (progress: number) => {
    const splashed = getProgress(progress, start, start + SPLASH_RATIO)
    const radius = size * easeOutBack(splashed)
    const body = spikes.map((spike, i): Point => {
      const angle = (i / SPIKES) * 2 * Math.PI
      return [
        x + radius * spike * Math.cos(angle),
        y + radius * spike * Math.sin(angle),
      ]
    })
    const circles = drops.map((drop) => {
      return createCircle(
        x + radius * drop.distance * Math.cos(drop.angle),
        y + radius * drop.distance * Math.sin(drop.angle),
        radius * drop.size,
      )
    })
    return createPolygon(body) + circles.join('')
  }
}

export function paintSplatter({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const cellWidth = width / COLUMNS
  const cellHeight = height / ROWS
  const size = 0.8 * Math.hypot(cellWidth, cellHeight)
  const splats = Array.from({ length: COLUMNS * ROWS }, (_, i) => {
    const column = (i % COLUMNS) + 0.35 + 0.3 * Math.random()
    const row = Math.floor(i / COLUMNS) + 0.35 + 0.3 * Math.random()
    const start = Math.random() * (1 - SPLASH_RATIO)
    return createSplat(column * cellWidth, row * cellHeight, size, start)
  })

  const getPath = (progress: number) => {
    return splats.map((getSplat) => getSplat(progress)).join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
