import { ANIMATIONS } from '../components/animations.ts'

const selectors = ANIMATIONS.map(({ name }) => {
  return `html[data-animation='${name}'] [data-for-animation]:not([data-for-animation='${name}'])`
})

export const animationCSS = `${selectors.join()}{display:none}`
