import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 20
const EASING = 'cubic-bezier(0.65, 0, 0.35, 1)'
const DURATION = 1100

export function cubeTurn({ width }: AnimationGeometry): AnimationSpec {
  const getKeyframes = (startAngle: number) => {
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      const progress = i / STEPS
      const angle = startAngle - 90 * progress
      const distance = (0.5 + 0.28 * Math.sin(Math.PI * progress)) * width
      return {
        backfaceVisibility: 'hidden',
        transform: `perspective(${2.2 * width}px) translateZ(${-distance}px) rotateY(${angle}deg) translateZ(${width / 2}px)`,
        filter: `brightness(${1 - (0.6 * Math.abs(angle)) / 90})`,
      }
    })
  }

  return {
    old: { keyframes: getKeyframes(0), duration: DURATION, easing: EASING },
    new: { keyframes: getKeyframes(90), duration: DURATION, easing: EASING },
  }
}
