import type { AnimationSpec } from 'transition-theme'

const DURATION = 800

export function rubberStamp(): AnimationSpec {
  return {
    old: {
      keyframes: [
        { transform: 'scale(1) translateY(0%)' },
        { offset: 0.42, transform: 'scale(1) translateY(0%)' },
        { offset: 0.48, transform: 'scale(1.05) translateY(1.5%)' },
        { offset: 0.6, transform: 'scale(1.02) translateY(0%)' },
        { transform: 'scale(1) translateY(0%)' },
      ],
      duration: DURATION,
      easing: 'linear',
    },
    new: {
      keyframes: [
        {
          transform: 'scale(3.4) rotate(-16deg)',
          opacity: 0,
          filter: 'contrast(2)',
          easing: 'cubic-bezier(0.7, 0, 1, 0.6)',
        },
        {
          offset: 0.42,
          transform: 'scale(0.9) rotate(-3deg)',
          opacity: 1,
          filter: 'contrast(1.6)',
          easing: 'ease-out',
        },
        {
          offset: 0.6,
          transform: 'scale(0.96) rotate(-3deg)',
          opacity: 1,
          filter: 'contrast(1.4)',
          easing: 'ease-in-out',
        },
        {
          transform: 'scale(1) rotate(0deg)',
          opacity: 1,
          filter: 'contrast(1)',
        },
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
