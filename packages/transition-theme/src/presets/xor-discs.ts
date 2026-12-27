import { getReach } from '../animations/origin.ts'
import { createCircle } from '../animations/path.ts'
import { easeInOut, getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 40
const GROW_RATIO = 0.68

const DISCS = [
  { x: 0.12, y: 0.2, delay: 0 },
  { x: 0.86, y: 0.3, delay: 0.08 },
  { x: 0.45, y: 0.95, delay: 0.16 },
  { x: 0.7, y: 0.75, delay: 0.24 },
  { x: 0.3, y: 0.55, delay: 0.32 },
]

export default function xorDiscs(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'xor-discs'>,
): AnimationSpec {
  const getPath = (progress: number) => {
    const discs = DISCS.map((disc) => {
      const x = disc.x * width
      const y = disc.y * height
      const reach = getReach({ width, height, x, y })
      const grown = getProgress(progress, disc.delay, disc.delay + GROW_RATIO)
      return createCircle(x, y, 1.02 * reach * easeInOut(grown))
    })
    return discs.join('')
  }

  return createRevealSpec(
    {
      clipPath: Array.from({ length: STEPS + 1 }, (_, i) => {
        return `path(evenodd, "${getPath(i / STEPS)}")`
      }),
    },
    config?.duration ?? 1500,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
