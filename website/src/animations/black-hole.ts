import type { AnimationSpec } from 'transition-theme'

const DURATION = 1400
const TURN = 420

const BLACK = {
  zIndex: 0,
  transform: 'none',
  clipPath: 'none',
  filter: 'brightness(0)',
}
const PAGE = {
  zIndex: 1,
  transform: 'rotate(0deg) scale(1)',
  clipPath: 'circle(75%)',
  filter: 'brightness(1)',
}

function getSwallowed(angle: number): Keyframe {
  return {
    zIndex: 1,
    transform: `rotate(${angle}deg) scale(0)`,
    clipPath: 'circle(40%)',
    filter: 'brightness(0.35)',
  }
}

export function blackHole(): AnimationSpec {
  return {
    old: {
      keyframes: [
        { ...PAGE, offset: 0, easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' },
        { ...getSwallowed(TURN), offset: 0.5 },
        { ...BLACK, offset: 0.5 },
        { ...BLACK, offset: 1 },
      ],
      duration: DURATION,
      easing: 'linear',
    },
    new: {
      keyframes: [
        { ...BLACK, offset: 0 },
        { ...BLACK, offset: 0.5 },
        {
          ...getSwallowed(-TURN),
          offset: 0.5,
          easing: 'cubic-bezier(0.1, 0.5, 0.4, 1)',
        },
        { ...PAGE, offset: 1 },
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
