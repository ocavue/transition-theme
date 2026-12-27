import { ANIMATIONS, DEFAULT_ANIMATION } from '../components/animations.ts'

function selectOthers(root: string, animation: string): string {
  return `${root} [data-for-animation]:not([data-for-animation='${animation}'])`
}

const selectors = [
  selectOthers('html:not([data-animation])', DEFAULT_ANIMATION),
  ...ANIMATIONS.map(({ name }) => {
    return selectOthers(`html[data-animation='${name}']`, name)
  }),
]

export const animationCSS = `${selectors.join()}{display:none}`
