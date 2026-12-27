import type { TransitionAnimation } from 'transition-theme'
import blur from 'transition-theme/presets/blur'
import circle from 'transition-theme/presets/circle'
import clock from 'transition-theme/presets/clock'
import diagonal from 'transition-theme/presets/diagonal'
import diamond from 'transition-theme/presets/diamond'
import fade from 'transition-theme/presets/fade'
import heart from 'transition-theme/presets/heart'
import hexagon from 'transition-theme/presets/hexagon'
import mosaic from 'transition-theme/presets/mosaic'
import none from 'transition-theme/presets/none'
import ripple from 'transition-theme/presets/ripple'
import scanline from 'transition-theme/presets/scanline'
import sparkle from 'transition-theme/presets/sparkle'
import split from 'transition-theme/presets/split'
import square from 'transition-theme/presets/square'
import sweep from 'transition-theme/presets/sweep'
import wipe from 'transition-theme/presets/wipe'
import zoom from 'transition-theme/presets/zoom'

import { shigureUiPreview } from './shigure-ui.ts'

import { customAnimations } from './index.ts'

export const previewAnimations: Partial<Record<string, TransitionAnimation>> = {
  ripple,
  circle,
  mosaic,
  sweep,
  wipe,
  diagonal,
  blur,
  zoom,
  fade,
  diamond,
  hexagon,
  square,
  split,
  scanline,
  sparkle,
  heart,
  clock,
  none,
  ...customAnimations,
  'shigure-ui': shigureUiPreview,
}
