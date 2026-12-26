import { applyOrigin } from '../animations/origin.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

export default function diamond(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'diamond'>,
): AnimationSpec {
  const { width, height, x, y } = applyOrigin(
    geometry,
    config?.origin ?? 'pointer',
  )
  const reach = Math.max(x, width - x) + Math.max(y, height - y)
  const center = `${x}px ${y}px`

  return createRevealSpec(
    {
      clipPath: [
        `polygon(${center}, ${center}, ${center}, ${center})`,
        `polygon(${x}px ${y - reach}px, ${x + reach}px ${y}px, ${x}px ${y + reach}px, ${x - reach}px ${y}px)`,
      ],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}
