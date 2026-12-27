import type { AnimationGeometry } from './types.ts'

/**
 * Returns the geometry with its point moved to the given origin.
 *
 * @internal
 */
export function applyOrigin(
  geometry: AnimationGeometry,
  origin: 'center' | 'pointer',
): AnimationGeometry {
  if (origin === 'pointer') return geometry
  const { width, height } = geometry
  return { width, height, x: width / 2, y: height / 2 }
}

/**
 * Returns the distance from the point to the farthest corner of the page.
 *
 * @internal
 */
export function getReach({ width, height, x, y }: AnimationGeometry): number {
  return Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
}
