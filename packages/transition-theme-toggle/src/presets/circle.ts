import { applyOrigin } from '../animations/origin.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

export default function circle(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'circle'>,
): AnimationSpec {
  const { width, height, x, y } = applyOrigin(
    geometry,
    config?.origin ?? 'pointer',
  )
  const maxRadius = Math.ceil(
    Math.hypot(Math.max(x, width - x), Math.max(y, height - y)),
  )

  return createRevealSpec(
    {
      clipPath: [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${maxRadius}px at ${x}px ${y}px)`,
      ],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}
