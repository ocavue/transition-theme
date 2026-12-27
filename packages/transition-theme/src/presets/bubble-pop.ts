import { createGrid } from '../animations/grid.ts'
import { createCircle, createPathKeyframes } from '../animations/path.ts'
import { easeOutBack, getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 50
const BUBBLES = 54
const POP_RATIO = 0.18

export default function bubblePop(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'bubble-pop'>,
): AnimationSpec {
  const { centers, cellWidth, cellHeight } = createGrid(width, height, BUBBLES)
  const cellRadius = Math.hypot(cellWidth, cellHeight) / 2
  const bubbles = centers.map(([x, y]) => ({
    x: x + (Math.random() - 0.5) * 0.5 * cellWidth,
    y: y + (Math.random() - 0.5) * 0.5 * cellHeight,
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

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1200,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
