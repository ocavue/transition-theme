import type { AnimationSpec } from 'transition-theme'

const WIDTH = 240
const HEIGHT = 150
const FRAMES = 24
const DURATION = 1400

const DROPS = [
  { x: 0.2, y: 0.3, delay: 0 },
  { x: 0.72, y: 0.2, delay: 0.07 },
  { x: 0.5, y: 0.75, delay: 0.14 },
  { x: 0.9, y: 0.8, delay: 0.21 },
  { x: 0.08, y: 0.9, delay: 0.28 },
]

function createNoise(): (x: number, y: number) => number {
  const values = Array.from({ length: 64 * 64 }, () => Math.random())
  const getValue = (x: number, y: number) => {
    return values[(y % 64) * 64 + (x % 64)] ?? 0
  }
  const getSmooth = (x: number, y: number) => {
    const left = Math.floor(x)
    const top = Math.floor(y)
    const u = (x - left) ** 2 * (3 - 2 * (x - left))
    const v = (y - top) ** 2 * (3 - 2 * (y - top))
    const upper = getValue(left, top) * (1 - u) + getValue(left + 1, top) * u
    const lower =
      getValue(left, top + 1) * (1 - u) + getValue(left + 1, top + 1) * u
    return upper * (1 - v) + lower * v
  }
  return (x, y) => {
    return (
      0.55 * getSmooth(x, y) +
      0.28 * getSmooth(2.1 * x, 2.1 * y) +
      0.17 * getSmooth(4.3 * x, 4.3 * y)
    )
  }
}

function drawMask(
  width: number,
  height: number,
  getAlpha: (x: number, y: number) => number,
): string {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return 'none'
  const image = context.createImageData(width, height)
  for (let i = 0; i < width * height; i++) {
    image.data[4 * i + 3] = 255 * getAlpha(i % width, Math.floor(i / width))
  }
  context.putImageData(image, 0, 0)
  return `url("${canvas.toDataURL()}")`
}

function createMask(): string {
  const noise = createNoise()
  const times = Array.from({ length: WIDTH * HEIGHT }, (_, i) => {
    const x = i % WIDTH
    const y = Math.floor(i / WIDTH)
    const distances = DROPS.map((drop) => {
      const dx = 1.6 * (x / WIDTH - drop.x)
      return Math.hypot(dx, y / HEIGHT - drop.y) + drop.delay
    })
    return 0.95 * Math.min(...distances) + 0.75 * noise(x / 22, y / 22)
  })
  const first = times.reduce((a, b) => Math.min(a, b)) - 0.02
  const last = times.reduce((a, b) => Math.max(a, b)) + 0.05

  return drawMask(WIDTH * FRAMES, HEIGHT, (x, y) => {
    const frame = Math.floor(x / WIDTH)
    const now = first + (last - first) * (frame / (FRAMES - 1)) ** 1.1
    return (now - (times[y * WIDTH + (x % WIDTH)] ?? 0)) / 0.035
  })
}

let maskImage: string | undefined

export function inkBleed(): AnimationSpec {
  maskImage ??= createMask()
  const mask = {
    maskImage,
    maskSize: `${FRAMES * 100}% 100%`,
    maskRepeat: 'no-repeat',
  }

  return {
    new: {
      keyframes: [
        { ...mask, maskPosition: '0% 0%' },
        { ...mask, maskPosition: '100% 0%' },
      ],
      duration: DURATION,
      easing: `steps(${FRAMES}, jump-none)`,
    },
  }
}
