import { applyOrigin } from '../animations/origin.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

export default function zoom(
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'zoom'>,
): AnimationSpec {
  const { x, y } = applyOrigin(geometry, config?.origin ?? 'center')
  const transformOrigin = `${x}px ${y}px`
  const duration = config?.duration ?? 400
  const easing = config?.easing ?? 'ease-in-out'

  return {
    old: {
      keyframes: {
        transform: ['scale(1)', 'scale(1.08)'],
        transformOrigin: [transformOrigin, transformOrigin],
      },
      duration,
      easing,
    },
    new: {
      keyframes: {
        opacity: [0, 1],
        transform: ['scale(0.92)', 'scale(1)'],
        transformOrigin: [transformOrigin, transformOrigin],
      },
      duration,
      easing,
    },
  }
}
