/**
 * Returns how far the progress is between the start and the end, from 0 to 1.
 *
 * @internal
 */
export function getProgress(
  progress: number,
  start: number,
  end: number,
): number {
  return Math.min(Math.max((progress - start) / (end - start), 0), 1)
}

/**
 * @internal
 */
export function interpolate(
  from: number,
  to: number,
  progress: number,
): number {
  return from + (to - from) * progress
}

/**
 * @internal
 */
export function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

/**
 * Goes past 1 before it lands on 1.
 *
 * @internal
 */
export function easeOutBack(progress: number): number {
  return 1 + 2.7 * (progress - 1) ** 3 + 1.7 * (progress - 1) ** 2
}
