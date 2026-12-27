import { ANIMATIONS, type AnimationInfo } from '../components/animations.ts'

export interface ExampleLine {
  text: string
  animation?: string
}

/**
 * Returns the code of a file for one animation. The array has the same length
 * for every animation. An item that differs between animations is shown only
 * for its own animation, and `false` hides the item.
 */
export type Template = (animation: AnimationInfo) => Array<string | false>

function toLines(text: string | false, animation?: string): ExampleLine[] {
  if (text === false) return []
  return text.split('\n').map((line) => ({ text: line, animation }))
}

export function mergeAnimations(template: Template): ExampleLine[] {
  const variants = ANIMATIONS.map((animation) => template(animation))
  const [first = []] = variants

  return first.flatMap((text, i) => {
    const texts = variants.map((variant) => variant[i] ?? false)
    if (texts.every((other) => other === text)) return toLines(text)
    return texts.flatMap((other, j) => toLines(other, ANIMATIONS[j]?.name))
  })
}

export function getCode(lines: ExampleLine[], animation: string): string {
  return lines
    .filter((line) => !line.animation || line.animation === animation)
    .map((line) => line.text)
    .join('\n')
}

export function importAnimation(
  { name, exportName, preset }: AnimationInfo,
  directory = '.',
): string | false {
  return !preset && `import { ${exportName} } from '${directory}/${name}.ts'`
}

export function openToggle(
  { name, exportName, preset }: AnimationInfo,
  indent = '',
): string {
  const value = preset ? `"${name}"` : `{${exportName}}`
  return `${indent}<ThemeToggle animation=${value} aria-label="Toggle theme">`
}
