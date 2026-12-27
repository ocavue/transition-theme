import type { TransitionAnimation } from 'transition-theme'

import { blackHole } from './black-hole.ts'
import { bounceDrop } from './bounce-drop.ts'
import { cornerPin } from './corner-pin.ts'
import { crtPowerOff } from './crt-power-off.ts'
import { earthquake } from './earthquake.ts'
import { glitch } from './glitch.ts'
import { hilbertCurve } from './hilbert-curve.ts'
import { inkBleed } from './ink-bleed.ts'
import { keyhole } from './keyhole.ts'
import { paintDrip } from './paint-drip.ts'
import { paintSplatter } from './paint-splatter.ts'
import { pinwheel } from './pinwheel.ts'
import { risingFog } from './rising-fog.ts'
import { rocketLaunch } from './rocket-launch.ts'
import { rubberStamp } from './rubber-stamp.ts'
import { sandSweep } from './sand-sweep.ts'
import { scribble } from './scribble.ts'
import { shigureUi } from './shigure-ui.ts'
import { spiralVortex } from './spiral-vortex.ts'
import { tileImplosion } from './tile-implosion.ts'

export const customAnimations: Partial<Record<string, TransitionAnimation>> = {
  glitch,
  'shigure-ui': shigureUi,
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
