import { applyOrigin } from '../animations/origin.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  AnimationSpec,
  ShapeAnimationOptions,
} from '../animations/types.ts'

export default function split(
  geometry: AnimationGeometry,
  config?: ShapeAnimationOptions,
): AnimationSpec {
  const { width, x } = applyOrigin(geometry, config?.origin ?? 'pointer')
  const right = width - x

  return createRevealSpec(
    {
      clipPath: [`inset(0 ${right}px 0 ${x}px)`, 'inset(0 0 0 0)'],
    },
    config?.duration ?? 400,
    config?.easing ?? 'ease-in-out',
    config?.reverse ?? false,
  )
}
