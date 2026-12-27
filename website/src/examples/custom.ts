import glitch from '../animations/glitch.ts?raw'
import shigureUi from '../animations/shigure-ui.ts?raw'

import type { ExampleLine } from './lines.ts'

function toLines(source: string): ExampleLine[] {
  return source
    .trimEnd()
    .split('\n')
    .map((text) => ({ text }))
}

export const customAnimationLines: Record<string, ExampleLine[]> = {
  glitch: toLines(glitch),
  'shigure-ui': toLines(shigureUi),
}
