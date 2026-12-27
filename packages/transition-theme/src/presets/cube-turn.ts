import { createSwapSpec } from '../animations/swap.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 20

export default function cubeTurn(
  { width }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'cube-turn'>,
): AnimationSpec {
  const createKeyframes = (startAngle: number): Keyframe[] => {
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      const progress = i / STEPS
      const angle = startAngle - 90 * progress
      const distance = width * (0.5 + 0.28 * Math.sin(Math.PI * progress))
      return {
        backfaceVisibility: 'hidden',
        transform: `perspective(${2.2 * width}px) translateZ(${-distance}px) rotateY(${angle}deg) translateZ(${width / 2}px)`,
        filter: `brightness(${1 - (0.6 * Math.abs(angle)) / 90})`,
      }
    })
  }

  return createSwapSpec(
    createKeyframes(0),
    createKeyframes(90),
    config?.duration ?? 1100,
    config?.easing ?? 'cubic-bezier(0.65, 0, 0.35, 1)',
    config?.reverse ?? false,
  )
}
