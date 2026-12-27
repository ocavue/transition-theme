import type { AnimationGeometry, AnimationSpec } from 'transition-theme'

const DURATION = 1100

export function pageTurn({ width }: AnimationGeometry): AnimationSpec {
  const getPage = (angle: number, brightness: number) => ({
    zIndex: 1,
    transformOrigin: 'left center',
    transform: `perspective(${3 * width}px) rotateY(${angle}deg)`,
    filter: `brightness(${brightness})`,
  })

  return {
    old: {
      keyframes: [
        { ...getPage(0, 1), easing: 'ease-out' },
        {
          ...getPage(-9, 1),
          offset: 0.2,
          easing: 'cubic-bezier(0.6, 0, 0.5, 1)',
        },
        getPage(-92, 0.6),
      ],
      duration: DURATION,
      easing: 'linear',
    },
    new: {
      keyframes: [{ filter: 'brightness(0.55)' }, { filter: 'brightness(1)' }],
      duration: DURATION,
      easing: 'linear',
    },
  }
}
