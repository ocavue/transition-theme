import { applyOrigin } from '../animations/origin.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 60

export default function clock(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'clock'>,
): AnimationSpec {
  const { x, y } = applyOrigin(geometry, config?.origin ?? 'pointer')
  const frames = Array.from({ length: STEPS + 1 }, (_, i) => ({
    maskImage: `conic-gradient(at ${x}px ${y}px, #000 ${(i / STEPS) * 360}deg, #0000 0)`,
  }))

  return createRevealSpec(
    frames,
    config?.duration ?? 600,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
