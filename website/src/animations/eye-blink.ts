import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 12
const POINTS = 24
const BLACK = { zIndex: 0, clipPath: 'none', filter: 'brightness(0)' }
const DURATION = 1100

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

function createPolygon(points: Point[]): string {
  const corners = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`)
  return `M${corners.join('L')}Z`
}

export function eyeBlink({ width, height }: AnimationGeometry): AnimationSpec {
  const blur = Math.max(1, 0.008 * width)

  const getEye = (open: number) => {
    const getLid = (side: -1 | 1) => {
      return Array.from({ length: POINTS + 1 }, (_, i): Point => {
        const u = i / POINTS
        const bend = 1 - ((u - 0.5) / 0.75) ** 2
        return [u * width, (0.5 + side * open * 0.95 * bend) * height]
      })
    }
    return createPolygon([...getLid(-1), ...getLid(1).reverse()])
  }

  const getKeyframe = (offset: number) => {
    const closed = 1 - Math.abs(2 * offset - 1)
    return {
      offset,
      zIndex: 1,
      clipPath: `path("${getEye(1 - easeInOut(closed))}")`,
      filter: `blur(${blur * closed}px) brightness(${1 - 0.4 * closed})`,
    }
  }

  const getHalf = (start: number) => {
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      return getKeyframe(start + i / STEPS / 2)
    })
  }

  return {
    old: {
      keyframes: [
        ...getHalf(0),
        { ...BLACK, offset: 0.5 },
        { ...BLACK, offset: 1 },
      ],
      duration: DURATION,
      easing: 'linear',
    },
    new: {
      keyframes: [
        { ...BLACK, offset: 0 },
        { ...BLACK, offset: 0.5 },
        ...getHalf(0.5),
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
