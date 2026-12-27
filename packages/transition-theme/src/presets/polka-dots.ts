import { createGrid } from '../animations/grid.ts'
import { applyOrigin } from '../animations/origin.ts'
import { createCircle, createPathKeyframes } from '../animations/path.ts'
import { easeInOut, getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 30
const DOTS = 126
const GROW_RATIO = 0.5

export default function polkaDots(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'polka-dots'>,
): AnimationSpec {
  const { width, height, x, y } = applyOrigin(
    geometry,
    config?.origin ?? 'center',
  )
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const { centers, cellWidth, cellHeight } = createGrid(width, height, DOTS)
  const radius = Math.hypot(cellWidth, cellHeight) * 0.52

  const getPath = (progress: number) => {
    const dots = centers.map(([dotX, dotY]) => {
      const distance = Math.hypot(dotX - x, dotY - y) / reach
      const start = distance * (1 - GROW_RATIO)
      const grown = getProgress(progress, start, start + GROW_RATIO)
      return createCircle(dotX, dotY, radius * easeInOut(grown))
    })
    return dots.join('')
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 900,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
