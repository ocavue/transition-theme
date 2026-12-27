import {
  createCircle,
  createPathKeyframes,
  type Point,
} from '../animations/path.ts'
import { getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 26
const DOTS = 720
const GROW_RATIO = 0.42

function getDots(width: number, height: number, size: number): Point[] {
  const columns = Math.ceil(width / size) + 1
  const rows = Math.ceil(height / (size / 2)) + 1
  return Array.from({ length: columns * rows }, (_, i): Point => {
    const row = Math.floor(i / columns)
    return [((i % columns) + (row % 2) / 2) * size, (row * size) / 2]
  })
}

export default function halftoneWave(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'halftone-wave'>,
): AnimationSpec {
  const size = Math.sqrt((2 * width * height) / DOTS)
  const radius = size * 0.52
  const dots = getDots(width, height, size)

  const getPath = (progress: number) => {
    const circles = dots.map(([x, y]) => {
      const distance = 0.85 * (x / width) + 0.15 * (y / height)
      const start = Math.min(distance, 1) * (1 - GROW_RATIO)
      const grown = getProgress(progress, start, start + GROW_RATIO)
      return createCircle(x, y, radius * grown)
    })
    return circles.join('')
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1100,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
