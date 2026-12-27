import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const SHAKES = 16
const SHAKE_RATIO = 0.62
const DURATION = 1300

function getRandom(range: number): string {
  return ((Math.random() - 0.5) * range).toFixed(2)
}

export function earthquake({
  width,
  height,
}: AnimationGeometry): AnimationSpec {
  const shakes = Array.from({ length: SHAKES + 1 }, (_, i): Keyframe => {
    const strength = i / SHAKES
    const x = getRandom(0.05 * width * strength)
    const y = getRandom(0.035 * width * strength)
    const angle = getRandom(4 * strength)
    return {
      zIndex: 1,
      offset: strength * SHAKE_RATIO,
      transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
      easing: i === SHAKES ? 'cubic-bezier(0.5, 0, 0.9, 0.6)' : 'linear',
    }
  })

  const fall = 1.1 * height + 0.08 * width

  return {
    old: {
      keyframes: [
        ...shakes,
        { zIndex: 1, transform: `translate(0px, ${fall}px) rotate(9deg)` },
      ],
      duration: DURATION,
      easing: 'linear',
    },
    new: {
      keyframes: [
        { transform: 'scale(1.05) translateY(0%)' },
        { offset: 0.8, transform: 'scale(1.05) translateY(0%)' },
        { offset: 0.86, transform: 'scale(1.05) translateY(1.6%)' },
        { offset: 0.92, transform: 'scale(1.03) translateY(-1%)' },
        { transform: 'scale(1) translateY(0%)' },
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
