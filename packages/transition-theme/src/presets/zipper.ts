import {
  createPathKeyframes,
  createPolygon,
  type Point,
} from '../animations/path.ts'
import { easeInOut, getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 44
const TEETH = 22
const OPEN_RATIO = 0.45
const OVERLAP = 0.8

export default function zipper(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'zipper'>,
): AnimationSpec {
  const toothWidth = width / TEETH
  const toothHeight = Math.max(5, height * 0.045)

  const getEdge = (side: -1 | 1, progress: number): Point[] => {
    const corners = Array.from({ length: 2 * TEETH }, (_, i): Point => {
      const tooth = Math.floor(i / 2)
      const x = (tooth + (i % 2 ? 0.88 : 0.12)) * toothWidth
      const start = (x / width) * (1 - OPEN_RATIO)
      const closed = getProgress(progress, start, start + OPEN_RATIO)
      const gap = 0.62 * height * easeInOut(1 - closed) - OVERLAP
      const bite = ((tooth % 2 ? 1 : -1) * toothHeight) / 2
      return [x, height / 2 + side * gap + bite]
    })
    const first = corners.at(0)?.[1] ?? 0
    const last = corners.at(-1)?.[1] ?? 0
    return [[0, first], ...corners, [width, last]]
  }

  const getPath = (progress: number) => {
    return (
      createPolygon([
        [0, -height],
        [width, -height],
        ...getEdge(-1, progress).reverse(),
      ]) +
      createPolygon([
        ...getEdge(1, progress),
        [width, 2 * height],
        [0, 2 * height],
      ])
    )
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1300,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
