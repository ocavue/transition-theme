import type {
  AnimationConfig,
  AnimationGeometry,
  AnimationName,
  BuiltinAnimationOptions,
  AnimationSpec,
  TransitionAnimation,
} from './types.ts'

type PresetAnimation<Name extends AnimationName> = (
  geometry: AnimationGeometry,
  config?: BuiltinAnimationOptions<Name>,
) => AnimationSpec

const loaders: {
  [Name in AnimationName]: () => Promise<{ default: PresetAnimation<Name> }>
} = {
  ripple: () => import('../presets/ripple.ts'),
  circle: () => import('../presets/circle.ts'),
  mosaic: () => import('../presets/mosaic.ts'),
  sweep: () => import('../presets/sweep.ts'),
  wipe: () => import('../presets/wipe.ts'),
  diagonal: () => import('../presets/diagonal.ts'),
  blur: () => import('../presets/blur.ts'),
  zoom: () => import('../presets/zoom.ts'),
  fade: () => import('../presets/fade.ts'),
  diamond: () => import('../presets/diamond.ts'),
  hexagon: () => import('../presets/hexagon.ts'),
  square: () => import('../presets/square.ts'),
  split: () => import('../presets/split.ts'),
  scanline: () => import('../presets/scanline.ts'),
  sparkle: () => import('../presets/sparkle.ts'),
  heart: () => import('../presets/heart.ts'),
  clock: () => import('../presets/clock.ts'),
  'liquid-fill': () => import('../presets/liquid-fill.ts'),
  'liquid-pools': () => import('../presets/liquid-pools.ts'),
  'polka-dots': () => import('../presets/polka-dots.ts'),
  'sonar-ping': () => import('../presets/sonar-ping.ts'),
  'venetian-blinds': () => import('../presets/venetian-blinds.ts'),
  'wave-blinds': () => import('../presets/wave-blinds.ts'),
  'xor-discs': () => import('../presets/xor-discs.ts'),
  'halftone-wave': () => import('../presets/halftone-wave.ts'),
  'bubble-pop': () => import('../presets/bubble-pop.ts'),
  zipper: () => import('../presets/zipper.ts'),
  'eye-blink': () => import('../presets/eye-blink.ts'),
  'page-turn': () => import('../presets/page-turn.ts'),
  'whip-pan': () => import('../presets/whip-pan.ts'),
  'card-flip': () => import('../presets/card-flip.ts'),
  'cube-turn': () => import('../presets/cube-turn.ts'),
  none: () => import('../presets/none.ts'),
}

/**
 * A built-in animation name, a built-in animation with its options, or your
 * own animation function.
 */
export type AnimationInput =
  AnimationName | AnimationConfig | TransitionAnimation

/**
 * @internal
 */
export const DEFAULT_ANIMATION: AnimationName = 'ripple'

/**
 * @internal
 */
export function isAnimationName(name: unknown): name is AnimationName {
  return typeof name === 'string' && Object.hasOwn(loaders, name)
}

/**
 * Reads the value of an animation attribute: the name of a built-in
 * animation, or a built-in animation with its options as JSON.
 *
 * @internal
 */
export function parseAnimation(
  value: string | null,
): AnimationName | AnimationConfig | undefined {
  if (isAnimationName(value)) return value
  if (!value?.includes('{')) return
  try {
    const config = JSON.parse(value) as { name?: unknown }
    return isAnimationName(config.name)
      ? (config as AnimationConfig)
      : undefined
  } catch {
    return
  }
}

/**
 * Writes a built-in animation as the value of an animation attribute.
 *
 * @internal
 */
export function stringifyAnimation(
  animation: AnimationName | AnimationConfig,
): string {
  return typeof animation === 'string' ? animation : JSON.stringify(animation)
}

/**
 * Returns the animation function. Loads the code of a built-in animation.
 *
 * @internal
 */
export async function loadAnimation(
  animation: AnimationInput,
): Promise<TransitionAnimation> {
  if (typeof animation === 'function') return animation
  const config = typeof animation === 'string' ? { name: animation } : animation
  let { name } = config
  if (!isAnimationName(name)) {
    console.warn(`[transition-theme] Unknown animation name "${String(name)}".`)
    name = DEFAULT_ANIMATION
  }
  const module = await loaders[name]()
  const preset = module.default as PresetAnimation<AnimationName>
  return (geometry) => preset(geometry, config)
}

/**
 * Returns the name of the built-in animation that the input selects. Returns
 * `undefined` for an animation function.
 *
 * @internal
 */
export function getAnimationName(
  animation: AnimationInput | null | undefined,
): AnimationName | undefined {
  if (typeof animation === 'function') return
  if (typeof animation === 'object' && animation) return animation.name
  return animation ?? DEFAULT_ANIMATION
}

/**
 * Downloads a built-in animation ahead of the first toggle.
 */
export function preloadAnimation(name: AnimationName): void {
  if (typeof window === 'undefined') return
  void loadAnimation(name)
}
