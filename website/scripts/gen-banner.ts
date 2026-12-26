// Generates `public/banner.svg`, the animated banner of the README.

import { readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

import { create, type Font } from 'fontkit'

const OUTPUT = path.join(import.meta.dirname, '../public/banner.svg')

const WIDTH = 1280
const HEIGHT = 520
const BLEED = 64
const MARGIN = 64
const DIAL_RADIUS = HEIGHT / 2 - MARGIN
const BUTTON = {
  x: WIDTH - MARGIN - DIAL_RADIUS,
  y: HEIGHT / 2,
  radius: DIAL_RADIUS - 47,
}
const PANEL = { x: MARGIN, y: 276, width: 696, height: 180, bar: 52 }
const CODE = { x: 98, y: 402, size: 29 }
const CODE_COLUMN = CODE.size * 0.6
const WORD_X = CODE.x + 24 * CODE_COLUMN

const HOLD_MS = 1600
const DELETE_DELAY_MS = 330
const DELETE_KEY_MS = 34
const TYPE_DELAY_MS = 130

const DURATIONS_MS = {
  ripple: 500,
  mosaic: 700,
  circle: 500,
  sweep: 600,
  sparkle: 1100,
  zoom: 400,
  scanline: 700,
  clock: 600,
}

type AnimationName = keyof typeof DURATIONS_MS
type Theme = 'light' | 'dark'

const ANIMATIONS: AnimationName[] = [
  'ripple',
  'mosaic',
  'circle',
  'sweep',
  'sparkle',
  'zoom',
  'scanline',
  'clock',
]

const COLORS: Record<Theme, Record<string, string>> = {
  light: {
    bg: '#f7f6f3',
    ink: '#15141a',
    soft: '#62606b',
    line: '#e0dcd3',
    dot: '#d9d4c9',
    editor: '#fffefb',
    rim: '#fff',
    edge: '#d3cdc1',
    icon: '#e8590c',
    tick: '#d0ccc2',
    caret: '#15141a',
    punctuation: '#8a8791',
    tag: '#c2410c',
    attribute: '#6d3fc4',
    string: '#0b7a55',
  },
  dark: {
    bg: '#0b0b10',
    ink: '#f2f1f6',
    soft: '#9a98a6',
    line: '#2a2934',
    dot: '#3a3847',
    editor: '#15141c',
    rim: '#4b495c',
    edge: '#08080c',
    icon: '#c3bdff',
    tick: '#34323f',
    caret: '#fff',
    punctuation: '#85828f',
    tag: '#ff9d6e',
    attribute: '#c3bdff',
    string: '#7fdcb3',
  },
}

const ICONS: Record<Theme, string> = {
  light:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  dark: '<path d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1-9-9"/>',
}

const CURSOR =
  '<path d="M0 0V25.2L5.9 19.7L9.8 28.7L14.1 26.8L10.2 18H18.2Z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'

interface Step {
  id: string
  animation: AnimationName
  theme: Theme
  startMs: number
  endMs: number
}

const STEPS: Step[] = []
for (const [i, animation] of ANIMATIONS.entries()) {
  const startMs = (STEPS.at(-1)?.endMs ?? 0) + HOLD_MS
  STEPS.push({
    id: `t${i}`,
    animation,
    theme: i % 2 ? 'light' : 'dark',
    startMs,
    endMs: startMs + DURATIONS_MS[animation],
  })
}
const LOOP_MS = STEPS.at(-1)!.endMs

function round(value: number): string {
  return String(Math.round(value * 100) / 100)
}

type Frame = [timeMs: number, css: string, easing?: string]

function animate(name: string, frames: Frame[], origin?: string): string {
  const body = frames.map(([timeMs, css, easing], i) => {
    const selectors = [`${Number(((timeMs / LOOP_MS) * 100).toFixed(4))}%`]
    if (i === 0 && timeMs > 0) selectors.unshift('0%')
    if (i === frames.length - 1 && timeMs < LOOP_MS) selectors.push('to')
    const timing = easing ? `;animation-timing-function:${easing}` : ''
    return `${selectors.join(',')}{${css}${timing}}`
  })
  const transformOrigin = origin ? `;transform-origin:${origin}` : ''
  return `.${name}{animation:${name} ${LOOP_MS}ms linear infinite both${transformOrigin}}@keyframes ${name}{${body.join('')}}`
}

const require = createRequire(import.meta.url)

async function loadFont(file: string): Promise<Font> {
  const font = create(await readFile(require.resolve(`@fontsource/${file}`)))
  if (!('layout' in font)) throw new Error(`${file} is a font collection`)
  return font
}

const SANS = await loadFont(
  'geist-sans/files/geist-sans-latin-400-normal.woff2',
)
const SANS_BOLD = await loadFont(
  'geist-sans/files/geist-sans-latin-600-normal.woff2',
)
const MONO = await loadFont(
  'geist-mono/files/geist-mono-latin-500-normal.woff2',
)

interface TextOptions {
  font: Font
  size: number
  x: number
  y: number
  fill: string
  tracking?: number
}

function drawText(text: string, options: TextOptions): string {
  const { font, size, x, y, fill, tracking = 0 } = options
  const scale = size / font.unitsPerEm
  const { glyphs, positions } = font.layout(text, { liga: false, calt: false })
  let penX = x
  let d = ''
  for (const [i, glyph] of glyphs.entries()) {
    d += glyph.path
      .scale(scale, -scale)
      .translate(penX, y)
      .toSVG()
      .replaceAll(/\d+\.\d+/g, (value) => {
        return String(Number(Number(value).toFixed(1)))
      })
    penX += positions[i].xAdvance * scale + tracking * size
  }
  return `<path d="${d}" fill="var(--${fill})"/>`
}

function drawCode(text: string, column: number, fill: string): string {
  return drawText(text, {
    font: MONO,
    size: CODE.size,
    x: CODE.x + column * CODE_COLUMN,
    y: CODE.y,
    fill,
  })
}

interface Reveal {
  defs: string
  css: string
  attribute: string
  outgoingCss?: string
}

function createReveal({ id, animation, startMs, endMs }: Step): Reveal {
  const { x, y } = BUTTON
  const reach = Math.hypot(Math.max(x, WIDTH - x), Math.max(y, HEIGHT - y))
  const durationMs = endMs - startMs
  const page = `M0 0H${WIDTH}V${HEIGHT}H0Z`
  const center = `${x}px ${y}px`
  const middle = `${WIDTH / 2}px ${HEIGHT / 2}px`
  const grow: Frame[] = [
    [startMs, 'transform:scale(0)', 'ease-in'],
    [endMs, 'transform:none'],
  ]
  const clip = (content: string, css: string): Reveal => ({
    defs: `<clipPath id="${id}c">${content}</clipPath>`,
    css,
    attribute: `clip-path="url(#${id}c)"`,
  })
  const mask = (content: string, css: string, gradient = ''): Reveal => ({
    defs: `${gradient}<mask id="${id}c" maskUnits="userSpaceOnUse" x="0" y="0" width="${WIDTH}" height="${HEIGHT}" style="mask-type:alpha">${content}</mask>`,
    css,
    attribute: `mask="url(#${id}c)"`,
  })

  switch (animation) {
    case 'ripple': {
      return mask(
        `<circle class="${id}" cx="${x}" cy="${y}" r="${Math.ceil(reach / 0.7)}" fill="url(#${id}g)"/>`,
        animate(id, grow, center),
        `<radialGradient id="${id}g"><stop offset=".7"/><stop offset="1" stop-opacity="0"/></radialGradient>`,
      )
    }
    case 'circle': {
      return clip(
        `<circle class="${id}" cx="${x}" cy="${y}" r="${Math.ceil(reach)}"/>`,
        animate(id, grow, center),
      )
    }
    case 'mosaic': {
      const columns = 12
      const size = WIDTH / columns
      const cells = Array.from(
        { length: columns * Math.ceil(HEIGHT / size) },
        (_, i) => {
          const cellX = ((i % columns) + 0.5) * size
          const cellY = (Math.floor(i / columns) + 0.5) * size
          return { cellX, cellY, distance: Math.hypot(cellX - x, cellY - y) }
        },
      )
      const farthest = Math.max(...cells.map((cell) => cell.distance))
      const half = size / 2 + 1
      const rects = cells.map(({ cellX, cellY, distance }) => {
        const delayMs = Math.round((distance / farthest) * durationMs * 0.6)
        return `<rect class="${id}" x="${round(cellX - half)}" y="${round(cellY - half)}" width="${round(2 * half)}" height="${round(2 * half)}" style="transform-origin:${round(cellX)}px ${round(cellY)}px;animation-delay:${delayMs}ms"/>`
      })
      return clip(
        rects.join(''),
        animate(id, [
          [startMs, 'transform:scale(0)'],
          [startMs + durationMs * 0.4, 'transform:none'],
        ]),
      )
    }
    case 'sweep': {
      const feather = WIDTH / 3
      const width = WIDTH + 2 * feather
      return mask(
        `<rect class="${id}" x="${round(-2 * feather)}" width="${round(width)}" height="${HEIGHT}" fill="url(#${id}g)"/>`,
        animate(id, [
          [startMs, `transform:translateX(${round(width)}px)`, 'ease-in-out'],
          [endMs, 'transform:none'],
        ]),
        `<linearGradient id="${id}g" x1="1" x2="0" y1="0" y2="0"><stop offset="${round((WIDTH + feather) / width)}"/><stop offset="1" stop-opacity="0"/></linearGradient>`,
      )
    }
    case 'sparkle': {
      const cx = WIDTH / 2
      const cy = HEIGHT / 2
      const radius = Math.hypot(cx, cy) / 0.35
      const small = `transform:scale(${(WIDTH / 4 / (2 * radius)).toFixed(5)})`
      const [top, right, bottom, left] = [
        cy - radius,
        cx + radius,
        cy + radius,
        cx - radius,
      ].map(round)
      return clip(
        `<path class="${id}" d="M${cx} ${top}Q${cx} ${cy} ${right} ${cy}Q${cx} ${cy} ${cx} ${bottom}Q${cx} ${cy} ${left} ${cy}Q${cx} ${cy} ${cx} ${top}Z"/>`,
        animate(
          id,
          [
            [startMs, 'transform:scale(0)', 'cubic-bezier(.34,1.56,.64,1)'],
            [startMs + durationMs * 0.3, small],
            [startMs + durationMs * 0.5, small, 'cubic-bezier(.7,0,.84,0)'],
            [endMs, 'transform:none'],
          ],
          middle,
        ),
      )
    }
    case 'zoom': {
      return {
        defs: '',
        css: animate(
          id,
          [
            [startMs, 'opacity:0;transform:scale(.92)', 'ease-in-out'],
            [endMs, 'opacity:1;transform:none'],
          ],
          middle,
        ),
        attribute: `class="${id}"`,
        outgoingCss: animate(
          `${id}o`,
          [
            [startMs, 'transform:none', 'ease-in-out'],
            [endMs, 'transform:scale(1.08)', 'step-end'],
            [endMs + 1, 'transform:none'],
          ],
          middle,
        ),
      }
    }
    case 'scanline': {
      const easing = 'cubic-bezier(.65,0,.35,1)'
      const line = 2 / HEIGHT
      return clip(
        `<path class="${id}" d="${page}"/>`,
        animate(
          id,
          [
            [startMs, 'transform:scale(0)', easing],
            [startMs + 1, `transform:scale(0,${line})`, easing],
            [startMs + durationMs / 2, `transform:scale(1,${line})`, easing],
            [endMs, 'transform:none'],
          ],
          center,
        ),
      )
    }
    case 'clock': {
      const radius = Math.ceil(reach)
      const length = round(Math.PI * radius)
      return mask(
        `<circle class="${id}" cx="${x}" cy="${y}" r="${radius / 2}" fill="none" stroke="#000" stroke-width="${radius}" stroke-dasharray="${length}" transform="rotate(-90 ${x} ${y})"/><path class="${id}z" d="${page}"/>`,
        animate(id, [
          [startMs, `stroke-dashoffset:${length}px;visibility:hidden`],
          [startMs + 1, `stroke-dashoffset:${length}px;visibility:visible`],
          [endMs, 'stroke-dashoffset:0px;visibility:visible'],
        ]) +
          animate(`${id}z`, [
            [endMs - 12, 'opacity:0'],
            [endMs - 4, 'opacity:1'],
          ]),
      )
    }
  }
}

interface Typing {
  timeMs: number
  word: AnimationName
  length: number
}

function createTyping(): Typing[] {
  const typing: Typing[] = [
    { timeMs: 0, word: ANIMATIONS.at(-1)!, length: ANIMATIONS.at(-1)!.length },
  ]
  for (const [i, word] of ANIMATIONS.entries()) {
    const previous = ANIMATIONS.at(i - 1)!
    let timeMs = STEPS[i].startMs - HOLD_MS + DELETE_DELAY_MS
    for (let length = previous.length - 1; length >= 0; length--) {
      typing.push({ timeMs, word: previous, length })
      timeMs += DELETE_KEY_MS
    }
    timeMs += TYPE_DELAY_MS
    for (let length = 1; length <= word.length; length++) {
      typing.push({ timeMs, word, length })
      timeMs += 58 + ((length * 7) % 3) * 9
    }
  }
  return typing
}

function animateTyping(
  name: string,
  getCss: (typing: Typing) => string,
): string {
  const frames: Frame[] = []
  for (const typing of createTyping()) {
    const css = getCss(typing)
    if (css !== frames.at(-1)?.[1]) {
      frames.push([typing.timeMs, css, 'step-end'])
    }
  }
  return animate(name, frames)
}

function animatePress(
  name: string,
  rest: string,
  pressed: string,
  origin?: string,
): string {
  return animate(
    name,
    STEPS.flatMap(({ startMs }): Frame[] => [
      [startMs - 150, rest, 'cubic-bezier(.4,0,.6,1)'],
      [startMs - 15, pressed, 'cubic-bezier(.2,1.7,.4,1)'],
      [startMs + 360, rest],
    ]),
    origin,
  )
}

function animatePointer(): string {
  const away = 'transform:translate(26px,30px)'
  const easing = 'cubic-bezier(.3,0,.2,1)'
  return animate(
    'pointer',
    STEPS.flatMap(({ startMs }): Frame[] => [
      [startMs - HOLD_MS, 'transform:none', easing],
      [startMs - HOLD_MS + 620, away],
      [startMs - 760, away, easing],
      [startMs - 190, 'transform:none'],
    ]),
  )
}

function animateCaret(): string {
  return animate(
    'caret',
    STEPS.flatMap(({ startMs }): Frame[] => [
      [startMs - HOLD_MS, 'opacity:0', 'step-end'],
      [startMs - HOLD_MS + 180, 'opacity:1', 'step-end'],
      [startMs - 130, 'opacity:0', 'step-end'],
    ]),
  )
}

function animateLayer(i: number): string {
  const startMs = i < 0 ? 0 : STEPS[i].startMs
  const hideMs = STEPS.at(i + 1)?.endMs
  const frames: Frame[] = [[startMs, 'opacity:1', 'step-end']]
  if (startMs > 0) frames.unshift([0, 'opacity:0', 'step-end'])
  if (i + 1 < STEPS.length && hideMs != null) {
    frames.push([hideMs, 'opacity:0', 'step-end'])
  }
  return animate(`layer${i + 1}`, frames)
}

function drawTicks(): string {
  const { x, y, radius } = BUTTON
  const lines = Array.from({ length: 60 }, (_, i) => {
    const angle = (i * Math.PI) / 30
    const point = (distance: number) => {
      return `${(x + distance * Math.sin(angle)).toFixed(1)} ${(y - distance * Math.cos(angle)).toFixed(1)}`
    }
    return `M${point(radius + 34)}L${point(radius + (i % 5 ? 40 : 47))}`
  })
  return `<path d="${lines.join('')}" stroke="var(--tick)" stroke-width="2.5" stroke-linecap="round"/>`
}

function drawStill(): string {
  const { x, y, width, height, bar } = PANEL
  const dots = [30, 54, 78].map(
    (offset) => `<circle cx="${x + offset}" cy="${y + bar / 2}" r="7"/>`,
  )
  return [
    `<path d="M0 0H${WIDTH}V${HEIGHT}H0Z" fill="var(--bg)"/>`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="20" fill="var(--editor)" stroke="var(--line)" stroke-width="2"/>`,
    `<path d="M${x} ${y + bar}h${width}" stroke="var(--line)" stroke-width="2"/>`,
    `<g fill="var(--dot)">${dots.join('')}</g>`,
    drawText('transition-theme', {
      font: SANS_BOLD,
      size: 95.95,
      x: 59.7,
      y: 133,
      fill: 'ink',
      tracking: -0.05,
    }),
    drawText('Light and dark, beautifully animated.', {
      font: SANS,
      size: 34,
      x: 60.9,
      y: 197,
      fill: 'soft',
      tracking: -0.01,
    }),
    drawCode('<', 0, 'punctuation'),
    drawCode('ThemeToggle', 1, 'tag'),
    drawCode('animation', 13, 'attribute'),
    drawCode('=', 22, 'punctuation'),
    drawCode('"', 23, 'string'),
    drawTicks(),
  ].join('')
}

function drawTyped(): string {
  const words = ANIMATIONS.map(
    (word) => `<g class="word-${word}"><use href="#word-${word}"/></g>`,
  )
  return `<g clip-path="url(#typed)">${words.join('')}</g><g class="tail"><use href="#tail"/><rect class="caret" x="${round(WORD_X - 1.5)}" y="${round(CODE.y - CODE.size * 0.94)}" width="3" height="${round(CODE.size * 1.26)}" rx="1.5" fill="var(--caret)"/></g>`
}

function drawButton(theme: Theme): string {
  const { x, y, radius } = BUTTON
  const iconSize = 114
  return `<circle class="shadow" cx="${x}" cy="${y + 28}" r="${round(radius * 1.37)}" fill="url(#shadow-${theme})"/><g class="button"><circle cx="${x}" cy="${y}" r="${radius}" fill="var(--edge)"/><circle cx="${x}" cy="${y}" r="${radius - 1.5}" fill="url(#face-${theme})"/><circle cx="${x}" cy="${y}" r="${radius - 3}" fill="none" stroke="var(--rim)" stroke-width="2"/><g transform="translate(${x - iconSize / 2} ${y - iconSize / 2}) scale(${iconSize / 24})" fill="none" stroke="var(--icon)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[theme]}</g></g>`
}

function drawBanner(): string {
  const reveals = STEPS.map(createReveal)
  const bleed = `<path d="M${-BLEED} ${-BLEED}H${WIDTH + BLEED}V${HEIGHT + BLEED}H${-BLEED}Z" fill="var(--bg)"/>`

  const drawLayer = (i: number): string => {
    const reveal = reveals.at(i)
    const next = i + 1 < reveals.length ? reveals[i + 1] : undefined
    const theme = i < 0 ? 'light' : STEPS[i].theme
    let page = `<use href="#still"/>${drawTyped()}${drawButton(theme)}`
    if (next?.outgoingCss) {
      page = `<g class="${STEPS[i + 1].id}o">${bleed}${page}</g>`
    }
    if (i >= 0 && reveal) {
      page = `<g ${reveal.attribute}>${reveal.outgoingCss ? bleed : ''}${page}</g>`
    }
    return `<g class="layer${i + 1}"><g class="${theme}">${page}</g></g>`
  }

  const layers = [-1, ...STEPS.keys()]
  const { x, y } = BUTTON
  const css = [
    ...Object.entries(COLORS).map(([theme, colors]) => {
      const variables = Object.entries(colors).map(([k, v]) => `--${k}:${v}`)
      return `.${theme}{${variables.join(';')}}`
    }),
    ...layers.map(animateLayer),
    ...reveals.map((reveal) => reveal.css + (reveal.outgoingCss ?? '')),
    ...ANIMATIONS.map((word) => {
      return animateTyping(
        `word-${word}`,
        (typing) => `visibility:${typing.word === word ? 'visible' : 'hidden'}`,
      )
    }),
    animateTyping(
      'tail',
      ({ length }) => `transform:translateX(${round(length * CODE_COLUMN)}px)`,
    ),
    animateCaret(),
    animatePointer(),
    animatePress(
      'tap',
      'transform:none',
      'transform:translate(-2px,-3px) scale(.88)',
    ),
    animatePress(
      'button',
      'transform:none',
      'transform:scale(.94)',
      `${x}px ${y}px`,
    ),
    animatePress(
      'shadow',
      'transform:none;opacity:1',
      'transform:scale(.91);opacity:.7',
      `${x}px ${y + 28}px`,
    ),
    '@media (prefers-reduced-motion:reduce){*{animation-play-state:paused!important}}',
  ]
  const defs = [
    `<clipPath id="frame"><rect width="${WIDTH}" height="${HEIGHT}" rx="24"/></clipPath>`,
    `<clipPath id="typed"><rect class="tail" x="${round(WORD_X - 320)}" y="${round(CODE.y - CODE.size * 1.3)}" width="320" height="${round(CODE.size * 1.9)}"/></clipPath>`,
    '<linearGradient id="face-light" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#ebe7df"/></linearGradient>',
    '<linearGradient id="face-dark" x2="0" y2="1"><stop stop-color="#302e3e"/><stop offset="1" stop-color="#1b1a24"/></linearGradient>',
    '<radialGradient id="shadow-light"><stop offset=".6" stop-color="#6b5838" stop-opacity=".34"/><stop offset=".78" stop-color="#6b5838" stop-opacity=".1"/><stop offset="1" stop-color="#6b5838" stop-opacity="0"/></radialGradient>',
    '<radialGradient id="shadow-dark"><stop offset=".6" stop-opacity=".9"/><stop offset=".8" stop-opacity=".35"/><stop offset="1" stop-opacity="0"/></radialGradient>',
    ...reveals.map((reveal) => reveal.defs),
    ...ANIMATIONS.map(
      (word) => `<g id="word-${word}">${drawCode(word, 24, 'string')}</g>`,
    ),
    `<g id="tail">${drawCode('"', 24, 'string')}${drawCode('/>', 26, 'punctuation')}</g>`,
    `<g id="still">${drawStill()}</g>`,
  ]
  const title =
    'transition-theme: the page changes between the light and the dark theme with eight different animations'

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" role="img" aria-label="${title}">`,
    '<!-- Generated by `scripts/gen-banner.ts`. Do not edit. -->',
    `<title>${title}</title>`,
    `<style>${css.join('')}</style>`,
    `<defs>${defs.join('')}</defs>`,
    `<g clip-path="url(#frame)">${layers.map(drawLayer).join('')}<g transform="translate(${x + 40} ${y + 44})"><g class="pointer"><g class="tap"><g transform="scale(1.75)">${CURSOR}</g></g></g></g></g>`,
    `<rect x=".5" y=".5" width="${WIDTH - 1}" height="${HEIGHT - 1}" rx="23.5" fill="none" stroke="#808088" stroke-opacity=".28"/>`,
    '</svg>',
    '',
  ].join('\n')
}

await writeFile(OUTPUT, drawBanner())
