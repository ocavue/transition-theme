import { applyOrigin } from '../animations/origin.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  AnimationSpec,
  ShapeAnimationOptions,
} from '../animations/types.ts'

export default function square(
  geometry: AnimationGeometry,
  config?: ShapeAnimationOptions,
): AnimationSpec {
  const { width, height, x, y } = applyOrigin(
    geometry,
    config?.origin ?? 'pointer',
  )
  const reach = Math.max(x, width - x, y, height - y)
  const center = `${x}px ${y}px`

  return createRevealSpec(
    {
      clipPath: [
        `polygon(${center}, ${center}, ${center}, ${center})`,
        `polygon(${x - reach}px ${y - reach}px, ${x + reach}px ${y - reach}px, ${x + reach}px ${y + reach}px, ${x - reach}px ${y + reach}px)`,
      ],
    },
    config?.duration ?? 500,
    config?.easing ?? 'ease-in',
    config?.reverse ?? false,
  )
}
