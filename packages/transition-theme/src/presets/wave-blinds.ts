import {
  createPathKeyframes,
  createPolygon,
  type Point,
} from '../animations/path.ts'
import { easeInOut, getProgress, interpolate } from '../animations/progress.ts'
import { createRevealSpec } from '../animations/reveal.ts'
import type {
  AnimationGeometry,
  BuiltinAnimationOptions,
  AnimationSpec,
} from '../animations/types.ts'

const STEPS = 40
const STRIPS = 8
const TIP_POINTS = 10
const FALL_RATIO = 0.5
const OVERLAP = 0.7

export default function waveBlinds(
  { width, height }: AnimationGeometry,
  config?: BuiltinAnimationOptions<'wave-blinds'>,
): AnimationSpec {
  const stripWidth = width / STRIPS
  const tipWidth = stripWidth / 2 + OVERLAP
  const tipHeight = stripWidth / 2
  const top = -2 * tipHeight

  const createStrip = (i: number, progress: number) => {
    const start = (i / (STRIPS - 1)) * (1 - FALL_RATIO)
    const fallen = getProgress(progress, start, start + FALL_RATIO)
    const x = (i + 0.5) * stripWidth
    const y = interpolate(-tipHeight, height + 1, easeInOut(fallen))
    const tip = Array.from({ length: TIP_POINTS + 1 }, (_, j): Point => {
      const angle = (j / TIP_POINTS) * Math.PI
      return [x + tipWidth * Math.cos(angle), y + tipHeight * Math.sin(angle)]
    })
    return createPolygon([[x - tipWidth, top], [x + tipWidth, top], ...tip])
  }

  const getPath = (progress: number) => {
    return Array.from({ length: STRIPS }, (_, i) => {
      return createStrip(i, progress)
    }).join('')
  }

  return createRevealSpec(
    createPathKeyframes(STEPS, getPath),
    config?.duration ?? 1100,
    config?.easing ?? 'linear',
    config?.reverse ?? false,
  )
}
