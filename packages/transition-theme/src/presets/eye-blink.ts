import { createBlackoutSpec } from '../animations/blackout.ts'
import { createPolygon, type Point } from '../animations/path.ts'
import { easeInOut } from '../animations/progress.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const POINTS = 24

export default function eyeBlink(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'eye-blink'>,
): AnimationSpec {
  const blur = Math.max(1, width * 0.008)

  const getEye = (open: number) => {
    const getLid = (side: -1 | 1) => {
      return Array.from({ length: POINTS + 1 }, (_, i): Point => {
        const u = i / POINTS
        const bend = 1 - ((u - 0.5) / 0.75) ** 2
        return [u * width, height / 2 + side * open * 0.95 * height * bend]
      })
    }
    return createPolygon([...getLid(-1), ...getLid(1).reverse()])
  }

  return createBlackoutSpec(
    (progress) => {
      const closed = 1 - Math.abs(2 * progress - 1)
      return {
        clipPath: `path("${getEye(1 - easeInOut(closed))}")`,
        filter: `blur(${blur * closed}px) brightness(${1 - 0.4 * closed})`,
      }
    },
    config?.duration ?? 1100,
    config?.easing ?? 'linear',
    false,
  )
}
