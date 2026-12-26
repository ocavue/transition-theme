import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

export default function blur(
  _geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<'blur'>,
): AnimationSpec {
  const duration = config?.duration ?? 400
  const easing = config?.easing ?? 'ease-in-out'

  return {
    old: {
      keyframes: { filter: ['blur(0)', 'blur(12px)'] },
      duration,
      easing,
    },
    new: {
      keyframes: { opacity: [0, 1], filter: ['blur(12px)', 'blur(0)'] },
      duration,
      easing,
    },
  }
}
