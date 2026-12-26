import type { TransitionAnimation } from 'transition-theme'

import { glitch } from './glitch.ts'
import { shigureUi } from './shigure-ui.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  glitch,
  'shigure-ui': shigureUi,
}
