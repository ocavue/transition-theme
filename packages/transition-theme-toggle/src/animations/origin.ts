import type { AnimationGeometry, AnimationOrigin } from './types.ts'

/**
 * Returns the geometry with its point moved to the given origin.
 *
 * @internal
 */
export function applyOrigin(
  geometry: AnimationGeometry,
  origin: AnimationOrigin,
): AnimationGeometry {
  if (origin === 'pointer') return geometry
  const { width, height } = geometry
  return { width, height, x: width / 2, y: height / 2 }
}
