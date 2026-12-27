import { CUSTOM_ANIMATIONS } from '../components/animations.ts'

import type { ExampleLine } from './lines.ts'

const sources = import.meta.glob<string>('../animations/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export interface CustomAnimationCode {
  name: string
  lines: ExampleLine[]
}

function getLines(name: string): ExampleLine[] {
  const source = sources[`../animations/${name}.ts`]
  if (!source) throw new Error(`Missing the code of the animation "${name}"`)
  return source
    .trimEnd()
    .split('\n')
    .map((text) => ({ text }))
}

export const customAnimationCode: CustomAnimationCode[] = CUSTOM_ANIMATIONS.map(
  ({ name }) => ({ name, lines: getLines(name) }),
)
