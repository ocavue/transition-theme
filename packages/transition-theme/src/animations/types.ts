/**
 * The size of the area that an animation covers, and the point where the
 * animation starts. All values are in pixels.
 */
export interface AnimationGeometry {
  width: number
  height: number
  x: number
  y: number
}

/**
 * The keyframes and the timing of one layer, as
 * [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate)
 * takes them.
 */
export interface AnimationLayerSpec {
  keyframes: Keyframe[] | PropertyIndexedKeyframes
  duration: number
  easing?: string
  direction?: PlaybackDirection
}

/**
 * The animations of the old theme layer and the new theme layer. Without a
 * layer, the theme changes at once.
 */
export interface AnimationSpec {
  old?: AnimationLayerSpec
  new?: AnimationLayerSpec
}

/**
 * A function that returns the animations of the theme change. Write your own
 * to use an animation that is not built in.
 */
export type TransitionAnimation = (geometry: AnimationGeometry) => AnimationSpec

/**
 * A built-in animation with its options.
 *
 * - `duration`: the duration in milliseconds.
 * - `easing`: the [easing function](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function).
 * - `reverse`: plays the animation backward. A shape then closes over the old
 *   theme, and `zoom` zooms out.
 * - `origin`: starts at the center of the page, or at the point where the user
 *   triggered the toggle. The default is `"center"` for `polka-dots`, `sparkle`,
 *   and `zoom`, and `"pointer"` for the others.
 */
export type AnimationConfig =
  | {
      name: 'ripple'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'circle'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'mosaic'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'sweep'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'wipe'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'diagonal'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'blur'
      duration?: number
      easing?: string
    }
  | {
      name: 'zoom'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'fade'
    }
  | {
      name: 'diamond'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'hexagon'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'square'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'split'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'scanline'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'sparkle'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'heart'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'clock'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'liquid-fill'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'liquid-pools'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'polka-dots'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'sonar-ping'
      duration?: number
      easing?: string
      reverse?: boolean
      origin?: 'center' | 'pointer'
    }
  | {
      name: 'vertical-blinds'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'wave-blinds'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'xor-discs'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'halftone-wave'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'bubble-pop'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'zipper'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'eye-blink'
      duration?: number
      easing?: string
    }
  | {
      name: 'page-turn'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'whip-pan'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'card-flip'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'cube-turn'
      duration?: number
      easing?: string
      reverse?: boolean
    }
  | {
      name: 'none'
    }

/**
 * The name of a built-in animation.
 */
export type AnimationName = AnimationConfig['name']

/**
 * The options of one built-in animation.
 *
 * @internal
 */
export type BuiltinAnimationOptions<Name extends AnimationName> = Omit<
  Extract<AnimationConfig, { name: Name }>,
  'name'
>
