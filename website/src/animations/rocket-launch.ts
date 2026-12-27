import type { AnimationSpec } from 'transition-theme'

const DURATION = 1000

const rocket = { zIndex: 1, transformOrigin: '50% 100%' }

export function rocketLaunch(): AnimationSpec {
  return {
    old: {
      keyframes: [
        {
          ...rocket,
          transform: 'translateY(0%) scale(1, 1)',
          filter: 'brightness(1)',
          easing: 'ease-out',
        },
        {
          ...rocket,
          offset: 0.3,
          transform: 'translateY(0%) scale(1.06, 0.84)',
          filter: 'brightness(1)',
        },
        {
          ...rocket,
          offset: 0.42,
          transform: 'translateY(0%) scale(1.06, 0.84)',
          filter: 'brightness(1.1)',
          easing: 'cubic-bezier(0.7, 0, 0.9, 0.4)',
        },
        {
          ...rocket,
          transform: 'translateY(-125%) scale(0.55, 1.5)',
          filter: 'brightness(2.6)',
        },
      ],
      duration: DURATION,
      easing: 'linear',
    },
    new: {
      keyframes: [
        { filter: 'brightness(0.5)' },
        { offset: 0.5, filter: 'brightness(0.5)' },
        { filter: 'brightness(1)' },
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
