import type { AnimationSpec } from 'transition-theme'

const DURATION = 1300
const FALL = 'cubic-bezier(0.33, 0, 0.67, 0.33)'
const RISE = 'cubic-bezier(0.33, 0.67, 0.67, 1)'

export function bounceDrop(): AnimationSpec {
  return {
    new: {
      keyframes: [
        { transform: 'translateY(-100%)', easing: FALL },
        { offset: 0.4, transform: 'translateY(0%)', easing: RISE },
        { offset: 0.54, transform: 'translateY(-24%)', easing: FALL },
        { offset: 0.68, transform: 'translateY(0%)', easing: RISE },
        { offset: 0.775, transform: 'translateY(-9%)', easing: FALL },
        { offset: 0.87, transform: 'translateY(0%)', easing: RISE },
        { offset: 0.935, transform: 'translateY(-3%)', easing: FALL },
        { transform: 'translateY(0%)' },
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
