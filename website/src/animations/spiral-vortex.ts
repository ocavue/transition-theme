import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 48
const ARMS = 4
const ARM_POINTS = 30
const TIP_POINTS = 8
const TWIST = 4.4
const TURN = 4
const DURATION = 1500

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

function createCircle(x: number, y: number, radius: number): string {
  const r = radius.toFixed(1)
  const right = (2 * radius).toFixed(1)
  const left = (-2 * radius).toFixed(1)
  return `M${(x - radius).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 1 ${right} 0a${r} ${r} 0 1 1 ${left} 0Z`
}

export function spiralVortex({
  width,
  height,
  x,
  y,
}: AnimationGeometry): AnimationSpec {
  const radius =
    1.15 * Math.hypot(Math.max(x, width - x), Math.max(y, height - y))

  const createArm = (arm: number, progress: number) => {
    const reach = radius * (1 - (1 - getProgress(progress, 0, 0.75)) ** 3)
    const spread = 0.06 + 0.94 * easeInOut(progress)
    const halfWidth = (Math.PI / ARMS) * 1.02 * spread

    const getPoint = (distance: number, side: number): Point => {
      const taper = Math.min(0.35 + distance + progress, 1)
      const angle =
        (arm / ARMS) * 2 * Math.PI +
        TWIST * distance +
        TURN * progress +
        side * halfWidth * taper
      return [
        x + reach * distance * Math.cos(angle),
        y + reach * distance * Math.sin(angle),
      ]
    }

    return createPolygon([
      ...Array.from({ length: ARM_POINTS + 1 }, (_, i) => {
        return getPoint(i / ARM_POINTS, -1)
      }),
      ...Array.from({ length: TIP_POINTS + 1 }, (_, i) => {
        return getPoint(1, -1 + (2 * i) / TIP_POINTS)
      }),
      ...Array.from({ length: ARM_POINTS + 1 }, (_, i) => {
        return getPoint(1 - i / ARM_POINTS, 1)
      }),
    ])
  }

  const getPath = (progress: number) => {
    const arms = Array.from({ length: ARMS }, (_, i) => createArm(i, progress))
    const core = 0.1 * progress + getProgress(progress, 0.7, 1) ** 3
    return arms.join('') + createCircle(x, y, radius * core)
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
