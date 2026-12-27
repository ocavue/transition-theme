import type { AnimationSpec } from './types.ts'

/**
 * Creates the spec that moves the old theme out and the new theme in. In
 * reverse, the two themes trade their keyframes and play them backward.
 *
 * @internal
 */
export function createSwapSpec(
  oldKeyframes: Keyframe[],
  newKeyframes: Keyframe[],
  duration: number,
  easing: string,
  reverse: boolean,
): AnimationSpec {
  if (!reverse) {
    return {
      old: { keyframes: oldKeyframes, duration, easing },
      new: { keyframes: newKeyframes, duration, easing },
    }
  }

  return {
    old: { keyframes: newKeyframes, duration, easing, direction: 'reverse' },
    new: { keyframes: oldKeyframes, duration, easing, direction: 'reverse' },
  }
}
