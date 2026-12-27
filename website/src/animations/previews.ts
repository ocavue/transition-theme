import type { TransitionAnimation } from 'transition-theme'
import blur from 'transition-theme/presets/blur'
import bubblePop from 'transition-theme/presets/bubble-pop'
import cardFlip from 'transition-theme/presets/card-flip'
import circle from 'transition-theme/presets/circle'
import clock from 'transition-theme/presets/clock'
import cubeTurn from 'transition-theme/presets/cube-turn'
import diagonal from 'transition-theme/presets/diagonal'
import diamond from 'transition-theme/presets/diamond'
import eyeBlink from 'transition-theme/presets/eye-blink'
import fade from 'transition-theme/presets/fade'
import halftoneWave from 'transition-theme/presets/halftone-wave'
import heart from 'transition-theme/presets/heart'
import hexagon from 'transition-theme/presets/hexagon'
import liquidFill from 'transition-theme/presets/liquid-fill'
import liquidPools from 'transition-theme/presets/liquid-pools'
import mosaic from 'transition-theme/presets/mosaic'
import none from 'transition-theme/presets/none'
import pageTurn from 'transition-theme/presets/page-turn'
import polkaDots from 'transition-theme/presets/polka-dots'
import ripple from 'transition-theme/presets/ripple'
import scanline from 'transition-theme/presets/scanline'
import sonarPing from 'transition-theme/presets/sonar-ping'
import sparkle from 'transition-theme/presets/sparkle'
import split from 'transition-theme/presets/split'
import square from 'transition-theme/presets/square'
import sweep from 'transition-theme/presets/sweep'
import verticalBlinds from 'transition-theme/presets/vertical-blinds'
import waveBlinds from 'transition-theme/presets/wave-blinds'
import whipPan from 'transition-theme/presets/whip-pan'
import wipe from 'transition-theme/presets/wipe'
import xorDiscs from 'transition-theme/presets/xor-discs'
import zipper from 'transition-theme/presets/zipper'
import zoom from 'transition-theme/presets/zoom'

import { glitch } from './glitch.ts'
import { shigureUiPreview } from './shigure-ui.ts'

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
  'liquid-fill': liquidFill,
  'liquid-pools': liquidPools,
  'polka-dots': polkaDots,
  'sonar-ping': sonarPing,
  'vertical-blinds': verticalBlinds,
  'wave-blinds': waveBlinds,
  'xor-discs': xorDiscs,
  'halftone-wave': halftoneWave,
  'bubble-pop': bubblePop,
  zipper,
  'eye-blink': eyeBlink,
  'page-turn': pageTurn,
  'whip-pan': whipPan,
  'card-flip': cardFlip,
  'cube-turn': cubeTurn,
  none,
  glitch,
  'shigure-ui': shigureUiPreview,
}
