import { createSwapSpec } from './swap.ts'
import type { AnimationSpec } from './types.ts'

const STEPS_PER_HALF = 12

const VISIBLE: Keyframe = {
  zIndex: 1,
  filter: 'none',
  transform: 'none',
  clipPath: 'none',
}

const BLACK: Keyframe = { ...VISIBLE, zIndex: 0, filter: 'brightness(0)' }

function createHalf(
  start: number,
  getKeyframe: (progress: number) => Keyframe,
): Keyframe[] {
  return Array.from({ length: STEPS_PER_HALF + 1 }, (_, i) => {
    const offset = start + i / STEPS_PER_HALF / 2
    return { ...VISIBLE, ...getKeyframe(offset), offset }
  })
}

/**
 * Creates the spec that shows the old theme in the first half and the new theme
 * in the second half, on a black background.
 *
 * @internal
 */
export function createBlackoutSpec(
  getKeyframe: (progress: number) => Keyframe,
  duration: number,
  easing: string,
  reverse: boolean,
): AnimationSpec {
  return createSwapSpec(
    [
      ...createHalf(0, getKeyframe),
      { ...BLACK, offset: 0.5 },
      { ...BLACK, offset: 1 },
    ],
    [
      { ...BLACK, offset: 0 },
      { ...BLACK, offset: 0.5 },
      ...createHalf(0.5, getKeyframe),
    ],
    duration,
    easing,
    reverse,
  )
}
