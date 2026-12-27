import {
  transformerNotationHighlight,
  transformerRemoveLineBreak,
  transformerStyleToClass,
} from '@shikijs/transformers'
import { createHighlighter, type ShikiTransformer } from 'shiki'

import type { ExampleLine } from './lines.ts'

import { examples, type ExampleFile } from './index.ts'

const highlighter = await createHighlighter({
  langs: ['astro', 'html', 'svelte', 'ts', 'tsx', 'vue'],
  themes: ['min-light', 'min-dark'],
})
const colors = transformerStyleToClass({ classPrefix: 'c-' })

function markAnimationLines(lines: ExampleLine[]): ShikiTransformer {
  return {
    line(node, line) {
      const animation = lines[line - 1]?.animation
      if (animation) node.properties['data-for-animation'] = animation
    },
  }
}

function highlightFile({ path, lang, lines, animation }: ExampleFile) {
  const code = lines.map((line) => line.text).join('\n')
  const html = highlighter.codeToHtml(code, {
    lang,
    themes: { light: 'min-light', dark: 'min-dark' },
    defaultColor: 'light-dark()',
    rootStyle: false,
    transformers: [
      transformerNotationHighlight(),
      markAnimationLines(lines),
      transformerRemoveLineBreak(),
      colors,
    ],
  })
  return { path, animation, html }
}

export const highlightedExamples = examples.map((example) => ({
  ...example,
  files: example.files.map(highlightFile),
}))

export type HighlightedExample = (typeof highlightedExamples)[number]

export const colorCSS = colors.getCSS()
