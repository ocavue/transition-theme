import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 48
const POINTS = 60
const DURATION = 1500

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

function getSurface(u: number, progress: number): number {
  const tilt = 0.3 * (u - 0.5) * Math.sin(13 * progress)
  const swell = 0.045 * Math.sin(9 * u + 16 * progress)
  const chop = 0.025 * Math.sin(17 * u - 21 * progress)
  return (tilt + swell + chop) * (1 - 0.7 * progress)
}

export function liquidFill({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const getPath = (progress: number) => {
    const rise = 0.6 * easeInOut(progress) + 0.4 * progress
    const level = 1.14 - 1.3 * rise
    const surface = Array.from({ length: POINTS + 1 }, (_, i): Point => {
      const u = i / POINTS
      return [u * width, (level + getSurface(u, progress)) * height]
    })
    const bottom = 1.5 * height
    return createPolygon([...surface, [width, bottom], [0, bottom]])
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
