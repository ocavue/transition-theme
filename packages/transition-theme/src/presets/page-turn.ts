import { createSwapSpec } from '../animations/swap.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

export default function pageTurn(
  { width }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'page-turn'>,
): AnimationSpec {
  const getPage = (angle: number, brightness: number): Keyframe => ({
    zIndex: 1,
    transformOrigin: 'left center',
    transform: `perspective(${3 * width}px) rotateY(${angle}deg)`,
    filter: `brightness(${brightness})`,
  })

  return createSwapSpec(
    [
      { ...getPage(0, 1), easing: 'ease-out' },
      {
        ...getPage(-9, 1),
        offset: 0.2,
        easing: 'cubic-bezier(0.6, 0, 0.5, 1)',
      },
      getPage(-92, 0.6),
    ],
    [{ filter: 'brightness(0.55)' }, { filter: 'brightness(1)' }],
    config?.duration ?? 1100,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
