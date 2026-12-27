import { createPathKeyframes, createRect } from '../animations/path.ts'
import { easeInOut, getProgress } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 36
const SLATS = 12
const OPEN_RATIO = 0.45
const OVERLAP = 1.5

export default function venetianBlinds(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'venetian-blinds'>,
): AnimationSpec {
  const slatWidth = width / SLATS

  const getPath = (progress: number) => {
    const slats = Array.from({ length: SLATS }, (_, i) => {
      const start = (i / (SLATS - 1)) * (1 - OPEN_RATIO)
      const opened = getProgress(progress, start, start + OPEN_RATIO)
      const open = (slatWidth + OVERLAP) * easeInOut(opened)
      return createRect((i + 0.5) * slatWidth - open / 2, 0, open, height)
    })
    return slats.join('')
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1000,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
