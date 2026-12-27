import {
  createPathKeyframes,
  createPolygon,
  type Point,
} from '../animations/path.ts'
import { easeInOut, interpolate } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 48
const POINTS = 60

function getSurface(u: number, progress: number): number {
  const tilt = 0.3 * (u - 0.5) * Math.sin(13 * progress)
  const swell = 0.045 * Math.sin(9 * u + 16 * progress)
  const chop = 0.025 * Math.sin(17 * u - 21 * progress)
  return (tilt + swell + chop) * (1 - 0.7 * progress)
}

export default function liquidFill(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'liquid-fill'>,
): AnimationSpec {
  const getPath = (progress: number) => {
    const rise = 0.6 * easeInOut(progress) + 0.4 * progress
    const level = interpolate(1.14, -0.16, rise)
    const surface = Array.from({ length: POINTS + 1 }, (_, i): Point => {
      const u = i / POINTS
      return [u * width, (level + getSurface(u, progress)) * height]
    })
    const bottom = height * 1.5
    return createPolygon([...surface, [width, bottom], [0, bottom]])
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1500,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
