import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 36
const BLADES = 8
const ARC_POINTS = 6
const TURN = 0.25 * Math.PI
const DURATION = 1500

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

export function pinwheel({ width, height }: AnimationGeometry): AnimationSpec {
  const x = width / 2
  const y = height / 2
  const radius = Math.hypot(width, height)
  const slice = (2 * Math.PI) / BLADES

  const createBlade = (blade: number, opened: number) => {
    const start = blade * slice + TURN * opened
    const arc = Array.from({ length: ARC_POINTS + 1 }, (_, i): Point => {
      const angle = start + (i / ARC_POINTS) * slice * opened * 1.01
      return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)]
    })
    return createPolygon([[x, y], ...arc])
  }

  const getPath = (progress: number) => {
    const opened = easeInOut(progress)
    return Array.from({ length: BLADES }, (_, i) => {
      return createBlade(i, opened)
    }).join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
