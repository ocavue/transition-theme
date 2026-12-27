import type { TransitionAnimation } from 'transition-theme'

import { blackHole } from './black-hole.ts'
import { bounceDrop } from './bounce-drop.ts'
import { bubblePop } from './bubble-pop.ts'
import { cornerPin } from './corner-pin.ts'
import { crtPowerOff } from './crt-power-off.ts'
import { cubeTurn } from './cube-turn.ts'
import { earthquake } from './earthquake.ts'
import { eyeBlink } from './eye-blink.ts'
import { glitch } from './glitch.ts'
import { halftoneWave } from './halftone-wave.ts'
import { hilbertCurve } from './hilbert-curve.ts'
import { inkBleed } from './ink-bleed.ts'
import { keyhole } from './keyhole.ts'
import { liquidFill } from './liquid-fill.ts'
import { liquidPools } from './liquid-pools.ts'
import { pageTurn } from './page-turn.ts'
import { paintDrip } from './paint-drip.ts'
import { paintSplatter } from './paint-splatter.ts'
import { pinwheel } from './pinwheel.ts'
import { polkaDots } from './polka-dots.ts'
import { risingFog } from './rising-fog.ts'
import { rocketLaunch } from './rocket-launch.ts'
import { rubberStamp } from './rubber-stamp.ts'
import { sandSweep } from './sand-sweep.ts'
import { scribble } from './scribble.ts'
import { shigureUi } from './shigure-ui.ts'
import { sonarPing } from './sonar-ping.ts'
import { spiralVortex } from './spiral-vortex.ts'
import { tileImplosion } from './tile-implosion.ts'
import { verticalBlinds } from './vertical-blinds.ts'
import { waveBlinds } from './wave-blinds.ts'
import { whipPan } from './whip-pan.ts'
import { xorDiscs } from './xor-discs.ts'
import { zipper } from './zipper.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  glitch,
  'shigure-ui': shigureUi,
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
  'cube-turn': cubeTurn,
  'paint-drip': paintDrip,
  'paint-splatter': paintSplatter,
  'ink-bleed': inkBleed,
  'sand-sweep': sandSweep,
  pinwheel,
  'hilbert-curve': hilbertCurve,
  'tile-implosion': tileImplosion,
  scribble,
  'spiral-vortex': spiralVortex,
  keyhole,
  'crt-power-off': crtPowerOff,
  'black-hole': blackHole,
  'rubber-stamp': rubberStamp,
  'rocket-launch': rocketLaunch,
  earthquake,
  'bounce-drop': bounceDrop,
  'corner-pin': cornerPin,
  'rising-fog': risingFog,
}
