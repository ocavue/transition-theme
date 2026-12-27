import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

type Point = [x: number, y: number]

const STEPS = 88
const STROKES = 13
const DRAW_RATIO = 0.82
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

export function scribble({ width, height }: AnimationGeometry): AnimationSpec {
  const gap = height / (STROKES - 2)
  const turns = Array.from({ length: STROKES + 1 }, (_, i): Point => {
    const side =
      i % 2 ? 0.97 + 0.06 * Math.random() : 0.03 - 0.06 * Math.random()
    return [side * width, (i - 1.1 + 0.2 * Math.random()) * gap]
  })

  const createStroke = (
    [startX, startY]: Point,
    [endX, endY]: Point,
    drawn: number,
    thickness: number,
  ) => {
    const radius = drawn ? thickness / 2 : 0
    const x = startX + (endX - startX) * drawn
    const y = startY + (endY - startY) * drawn
    const length = Math.hypot(endX - startX, endY - startY)
    const offsetX = (-(endY - startY) / length) * radius
    const offsetY = ((endX - startX) / length) * radius
    return (
      createPolygon([
        [startX - offsetX, startY - offsetY],
        [x - offsetX, y - offsetY],
        [x + offsetX, y + offsetY],
        [startX + offsetX, startY + offsetY],
      ]) +
      createCircle(startX, startY, radius) +
      createCircle(x, y, radius)
    )
  }

  const getPath = (progress: number) => {
    const head = getProgress(progress, 0, DRAW_RATIO) * STROKES
    const spread = easeInOut(getProgress(progress, 0.55, 1))
    const thickness = gap * (0.95 + 1.4 * spread)
    const strokes = turns.slice(1).map((end, i) => {
      const drawn = Math.min(Math.max(head - i, 0), 1)
      return createStroke(turns[i] ?? end, end, drawn, thickness)
    })
    return strokes.join('')
  }

  const keyframes = Array.from({ length: STEPS + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / STEPS)}")`,
  }))
  return { new: { keyframes, duration: DURATION, easing: 'linear' } }
}
