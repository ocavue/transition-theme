import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 40
const STRIPS = 8
const TIP_POINTS = 10
const FALL_RATIO = 0.5
const OVERLAP = 0.7
const DURATION = 1100

function getProgress(progress: number, start: number, end: number): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

export function waveBlinds({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const stripWidth = width / STRIPS
  const tipWidth = stripWidth / 2 + OVERLAP
  const tipHeight = stripWidth / 2
  const top = -2 * tipHeight

  const createStrip = (i: number, progress: number) => {
    const start = (i / (STRIPS - 1)) * (1 - FALL_RATIO)
    const fallen = easeInOut(getProgress(progress, start, start + FALL_RATIO))
    const x = (i + 0.5) * stripWidth
    const y = -tipHeight + (height + tipHeight + 1) * fallen
    const tip = Array.from({ length: TIP_POINTS + 1 }, (_, j): Point => {
      const angle = (j / TIP_POINTS) * Math.PI
      return [x + tipWidth * Math.cos(angle), y + tipHeight * Math.sin(angle)]
    })
    return createPolygon([[x - tipWidth, top], [x + tipWidth, top], ...tip])
  }

  const getPath = (progress: number) => {
    return Array.from({ length: STRIPS }, (_, i) => {
      return createStrip(i, progress)
    }).join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
