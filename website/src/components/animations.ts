import type { AnimationName } from 'transition-theme-toggle'

import { GITHUB_URL } from '../site.ts'

export interface AnimationInfo {
  name: string
  exportName: string
  preset?: AnimationName
}

export const DEFAULT_ANIMATION = 'ripple'

const PRESET_NAMES: AnimationName[] = [
  'ripple',
  'circle',
  'mosaic',
  'sweep',
  'wipe',
  'diagonal',
  'blur',
  'zoom',
  'fade',
  'diamond',
  'hexagon',
  'square',
  'split',
  'scanline',
  'sparkle',
  'heart',
  'clock',
  'none',
]

export const CUSTOM_ANIMATIONS: AnimationInfo[] = [
  { name: 'glitch', exportName: 'glitch' },
  { name: 'shigure-ui', exportName: 'shigureUi' },
]

export const ANIMATIONS: AnimationInfo[] = [
  ...PRESET_NAMES.map((name) => ({ name, exportName: name, preset: name })),
  ...CUSTOM_ANIMATIONS,
]

export function getSourceUrl(animation: AnimationInfo): string {
  return `${GITHUB_URL}/blob/master/website/src/animations/${animation.name}.ts`
}
