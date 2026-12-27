import {
  transformerNotationHighlight,
  transformerStyleToClass,
} from '@shikijs/transformers'
import { codeToHtml, type ShikiTransformer } from 'shiki'

import { DEFAULT_ANIMATION } from '../components/animations.ts'

import type { ExampleLine } from './lines.ts'

import type { Example, ExampleFile } from './index.ts'

export interface HighlightedFile extends ExampleFile {
  html: string
}

export interface HighlightedExample extends Example {
  files: HighlightedFile[]
}

function markAnimationLines(lines: ExampleLine[]): ShikiTransformer {
  return {
    line(node, line) {
      const animation = lines[line - 1]?.animation
      if (!animation) return
      node.properties['data-for-animation'] = animation
      node.properties.hidden = animation !== DEFAULT_ANIMATION
    },
    code(node) {
      node.children = node.children.filter((child) => child.type === 'element')
    },
  }
}

export async function highlightExamples(
  examples: Example[],
): Promise<{ examples: HighlightedExample[]; css: string }> {
  const colors = transformerStyleToClass({ classPrefix: 'c-' })

  const highlightFile = async (file: ExampleFile): Promise<HighlightedFile> => {
    const code = file.lines.map((line) => line.text).join('\n')
    const html = await codeToHtml(code, {
      lang: file.lang,
      themes: { light: 'min-light', dark: 'min-dark' },
      defaultColor: 'light-dark()',
      rootStyle: false,
      transformers: [
        transformerNotationHighlight(),
        markAnimationLines(file.lines),
        colors,
      ],
    })
    return { ...file, html }
  }

  const highlighted = await Promise.all(
    examples.map(async (example) => ({
      ...example,
      files: await Promise.all(example.files.map(highlightFile)),
    })),
  )
  return { examples: highlighted, css: colors.getCSS() }
}
