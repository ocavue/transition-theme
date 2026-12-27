import type { AnimationSpec } from 'transition-theme'

const DURATION = 1000

const BLACK = { zIndex: 0, transform: 'none', filter: 'brightness(0)' }
const SCREEN = {
  zIndex: 1,
  transform: 'scale(1, 1)',
  filter: 'contrast(1) brightness(1)',
}
const LINE = {
  zIndex: 1,
  transform: 'scale(1, 0.008)',
  filter: 'contrast(0.25) brightness(3.4)',
}
const DOT = { ...LINE, transform: 'scale(0.004, 0.008)' }
const OFF = { ...LINE, transform: 'scale(0, 0)' }

export function crtPowerOff(): AnimationSpec {
  return {
    old: {
      keyframes: [
        { ...SCREEN, offset: 0, easing: 'cubic-bezier(0.7, 0, 0.9, 0.4)' },
        { ...LINE, offset: 0.27, easing: 'ease-in' },
        { ...DOT, offset: 0.46 },
        { ...OFF, offset: 0.5 },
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
        { ...OFF, offset: 0.5, easing: 'ease-out' },
        { ...LINE, offset: 0.7, easing: 'cubic-bezier(0.1, 0.7, 0.2, 1)' },
        { ...SCREEN, offset: 1 },
      ],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
