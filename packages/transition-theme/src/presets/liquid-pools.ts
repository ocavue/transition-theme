import { applyOrigin } from '../animations/origin.ts'
import {
  createPathKeyframes,
  createPolygon,
  type Point,
} from '../animations/path.ts'
import { getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 36
const POINTS = 72
const FAR_POOL_DELAY = 0.12

function createPool(
  x: number,
  y: number,
  radius: number,
  phase: number,
  wobble: number,
): string {
  return createPolygon(
    Array.from({ length: POINTS }, (_, i): Point => {
      const angle = (i / POINTS) * 2 * Math.PI
      const wave =
        0.65 * Math.sin(3 * angle + phase) + 0.35 * Math.sin(5 * angle - phase)
      const r = radius * (1 + wobble * wave)
      return [x + r * Math.cos(angle), y + r * Math.sin(angle)]
    }),
  )
}

export default function liquidPools(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'liquid-pools'>,
): AnimationSpec {
  const { width, height, x, y } = applyOrigin(
    geometry,
    config?.origin ?? 'pointer',
  )
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))

  const getPath = (progress: number) => {
    const wobble = 0.24 - 0.14 * progress
    const near = 1.15 * reach * progress ** 1.6
    const far = 0.8 * reach * getProgress(progress, FAR_POOL_DELAY, 1) ** 1.6
    return (
      createPool(x, y, near, 6 * progress, wobble) +
      createPool(width - x, height - y, far, 6 * progress + 2, wobble)
    )
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1000,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
