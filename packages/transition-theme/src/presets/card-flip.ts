import { createBlackoutSpec } from '../animations/blackout.ts'
import { easeInOut, getProgress } from '../animations/progress.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

export default function cardFlip(
  { width }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'card-flip'>,
): AnimationSpec {
  return createBlackoutSpec(
    (progress) => {
      const distance = 1 - Math.abs(2 * progress - 1)
      const scale = 1 - 0.34 * easeInOut(getProgress(distance, 0, 0.6))
      const turn = 180 * easeInOut(getProgress(progress, 0.1, 0.9))
      const angle = progress < 0.5 ? turn : turn - 180
      return {
        transform: `perspective(${2.5 * width}px) scale(${scale}) rotateY(${angle}deg)`,
      }
    },
    config?.duration ?? 1200,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
