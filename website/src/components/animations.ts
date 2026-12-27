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
  { name: 'liquid-fill', exportName: 'liquidFill' },
  { name: 'liquid-pools', exportName: 'liquidPools' },
  { name: 'polka-dots', exportName: 'polkaDots' },
  { name: 'sonar-ping', exportName: 'sonarPing' },
  { name: 'vertical-blinds', exportName: 'verticalBlinds' },
  { name: 'wave-blinds', exportName: 'waveBlinds' },
  { name: 'xor-discs', exportName: 'xorDiscs' },
  { name: 'halftone-wave', exportName: 'halftoneWave' },
  { name: 'bubble-pop', exportName: 'bubblePop' },
  { name: 'eye-blink', exportName: 'eyeBlink' },
  { name: 'page-turn', exportName: 'pageTurn' },
  { name: 'whip-pan', exportName: 'whipPan' },
  { name: 'cube-turn', exportName: 'cubeTurn' },
  { name: 'paint-drip', exportName: 'paintDrip' },
  { name: 'ink-bleed', exportName: 'inkBleed' },
  { name: 'pinwheel', exportName: 'pinwheel' },
  { name: 'tile-implosion', exportName: 'tileImplosion' },
  { name: 'scribble', exportName: 'scribble' },
  { name: 'spiral-vortex', exportName: 'spiralVortex' },
  { name: 'crt-power-off', exportName: 'crtPowerOff' },
  { name: 'black-hole', exportName: 'blackHole' },
  { name: 'bounce-drop', exportName: 'bounceDrop' },
]

export const ANIMATIONS: AnimationInfo[] = [
  ...PRESET_NAMES.map((name) => ({ name, exportName: name, preset: name })),
  ...CUSTOM_ANIMATIONS,
]
