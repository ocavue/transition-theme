import { applyOrigin } from '../animations/origin.ts'
import {
  createCircle,
  createPathKeyframes,
  createRing,
} from '../animations/path.ts'
import { easeInOut, getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 44
const PING_DELAYS = [0, 0.11, 0.22]
const PING_RATIO = 0.5
const DISC_DELAY = 0.35

export default function sonarPing(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'sonar-ping'>,
): AnimationSpec {
  const { width, height, x, y } = applyOrigin(
    geometry,
    config?.origin ?? 'pointer',
  )
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const thickness = Math.max(2, reach * 0.012)

  const getPath = (progress: number) => {
    const rings = PING_DELAYS.map((delay) => {
      const grown = getProgress(progress, delay, delay + PING_RATIO)
      return createRing(x, y, 1.05 * reach * grown ** 0.8, thickness)
    })
    const disc = easeInOut(getProgress(progress, DISC_DELAY, 1))
    return rings.join('') + createCircle(x, y, 1.02 * reach * disc)
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1200,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
