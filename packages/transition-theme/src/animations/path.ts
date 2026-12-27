export type Point = readonly [x: number, y: number]

function round(value: number): number {
  return Math.round(value * 10) / 10
}

/**
 * Returns the path of a polygon. Clockwise points keep overlapping shapes
 * filled.
 *
 * @internal
 */
export function createPolygon(points: Point[]): string {
  return `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}Z`
}

/**
 * @internal
 */
export function createRect(
  x: number,
  y: number,
  width: number,
  height: number,
): string {
  return createPolygon([
    [x, y],
    [x + width, y],
    [x + width, y + height],
    [x, y + height],
  ])
}

function createArcs(
  x: number,
  y: number,
  radius: number,
  sweep: 0 | 1,
): string {
  const r = round(radius)
  return `M${round(x - r)} ${round(y)}a${r} ${r} 0 1 ${sweep} ${2 * r} 0a${r} ${r} 0 1 ${sweep} ${-2 * r} 0Z`
}

/**
 * @internal
 */
export function createCircle(x: number, y: number, radius: number): string {
  return createArcs(x, y, radius, 1)
}

/**
 * @internal
 */
export function createRing(
  x: number,
  y: number,
  radius: number,
  thickness: number,
): string {
  const inner = Math.max(radius - thickness, 0)
  return createArcs(x, y, radius, 1) + createArcs(x, y, inner, 0)
}

/**
 * Returns `steps + 1` keyframes that clip a layer to a path. The path needs the
 * same commands at every progress.
 *
 * @internal
 */
export function createPathKeyframes(
  steps: number,
  getPath: (progress: number) => string,
): Keyframe[] {
  return Array.from({ length: steps + 1 }, (_, i) => ({
    clipPath: `path("${getPath(i / steps)}")`,
  }))
}
