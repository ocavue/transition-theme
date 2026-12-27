import { easeInOut } from '../animations/progress.ts'
import { createSwapSpec } from '../animations/swap.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 20
const ZOOM = 0.06

export default function whipPan(
  { width }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'whip-pan'>,
): AnimationSpec {
  const createKeyframes = (offset: number): Keyframe[] => {
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      const progress = i / STEPS
      const speed = Math.sin(Math.PI * progress) ** 2
      const x = offset - 100 * easeInOut(progress)
      return {
        transform: `translateX(${x}%) scale(${1 + ZOOM * speed})`,
        filter: `blur(${0.03 * width * speed}px)`,
      }
    })
  }

  return createSwapSpec(
    createKeyframes(0),
    createKeyframes(100),
    config?.duration ?? 650,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
