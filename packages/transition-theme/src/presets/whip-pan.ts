import { easeInOut } from '../animations/progress.ts'
import { createSwapSpec } from '../animations/swap.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 20
const ZOOM = 0.1

export default function whipPan(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'whip-pan'>,
): AnimationSpec {
  const blur = 0.025 * Math.min(width, height)
  const createKeyframes = (offset: number): Keyframe[] => {
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      const progress = i / STEPS
      const speed = Math.sin(Math.PI * progress) ** 2
      const x = offset - 100 * easeInOut(progress)
      return {
        transform: `translateX(${x}%) scale(${1 + ZOOM * speed})`,
        filter: `blur(${blur * speed}px)`,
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
