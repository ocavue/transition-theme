import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const STEPS = 20
const ZOOM = 0.1
const DURATION = 650

function easeInOut(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - 4 * (1 - progress) ** 3
}

export function whipPan({ width, height }: AnimationGeometry): AnimationSpec {
  const blur = 0.025 * Math.min(width, height)

  const getKeyframes = (startX: number) => {
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      const progress = i / STEPS
      const speed = Math.sin(Math.PI * progress) ** 2
      const x = startX - 100 * easeInOut(progress)
      return {
        transform: `translateX(${x}%) scale(${1 + ZOOM * speed})`,
        filter: `blur(${blur * speed}px)`,
      }
    })
  }

  return {
    old: { keyframes: getKeyframes(0), duration: DURATION, easing: 'linear' },
    new: { keyframes: getKeyframes(100), duration: DURATION, easing: 'linear' },
  }
}
