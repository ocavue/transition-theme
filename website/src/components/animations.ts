import type { AnimationName } from 'transition-theme'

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
