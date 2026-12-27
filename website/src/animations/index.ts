import type { TransitionAnimation } from 'transition-theme'

import { blackHole } from './black-hole.ts'
import { bounceDrop } from './bounce-drop.ts'
import { bubblePop } from './bubble-pop.ts'
import { crtPowerOff } from './crt-power-off.ts'
import { cubeTurn } from './cube-turn.ts'
import { eyeBlink } from './eye-blink.ts'
import { glitch } from './glitch.ts'
import { halftoneWave } from './halftone-wave.ts'
import { inkBleed } from './ink-bleed.ts'
import { liquidFill } from './liquid-fill.ts'
import { liquidPools } from './liquid-pools.ts'
import { pageTurn } from './page-turn.ts'
import { paintDrip } from './paint-drip.ts'
import { pinwheel } from './pinwheel.ts'
import { polkaDots } from './polka-dots.ts'
import { scribble } from './scribble.ts'
import { shigureUi } from './shigure-ui.ts'
import { sonarPing } from './sonar-ping.ts'
import { spiralVortex } from './spiral-vortex.ts'
import { tileImplosion } from './tile-implosion.ts'
import { verticalBlinds } from './vertical-blinds.ts'
import { waveBlinds } from './wave-blinds.ts'
import { whipPan } from './whip-pan.ts'
import { xorDiscs } from './xor-discs.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  'shigure-ui': shigureUi,
  glitch,
  'liquid-fill': liquidFill,
  'liquid-pools': liquidPools,
  'polka-dots': polkaDots,
  'sonar-ping': sonarPing,
  'vertical-blinds': verticalBlinds,
  'wave-blinds': waveBlinds,
  'xor-discs': xorDiscs,
  'halftone-wave': halftoneWave,
  'bubble-pop': bubblePop,
  'eye-blink': eyeBlink,
  'page-turn': pageTurn,
  'whip-pan': whipPan,
  'cube-turn': cubeTurn,
  'paint-drip': paintDrip,
  'ink-bleed': inkBleed,
  pinwheel,
  'tile-implosion': tileImplosion,
  scribble,
  'spiral-vortex': spiralVortex,
  'crt-power-off': crtPowerOff,
  'black-hole': blackHole,
  'bounce-drop': bounceDrop,
}
