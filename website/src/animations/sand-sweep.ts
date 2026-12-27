import type { AnimationSpec } from 'transition-theme'

const WIDTH = 1500
const HEIGHT = 420
const DURATION = 1200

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
  return drawMask(WIDTH, HEIGHT, (x, y) => {
    const slant = 0.13 * (y / HEIGHT)
    const front = 0.41 + slant + 0.12 * (noise(x / 40, y / 40) - 0.5)
    const density = 0.5 - (x / WIDTH - front) / 0.09
    return Math.random() < density ? 1 : 0
  })
}

let maskImage: string | undefined

export function sandSweep(): AnimationSpec {
  maskImage ??= createMask()
  const mask = { maskImage, maskSize: '300% 100%', maskRepeat: 'no-repeat' }

  return {
    new: {
      keyframes: [
        { ...mask, maskPosition: '100% 0%' },
        { ...mask, maskPosition: '0% 0%' },
      ],
      duration: DURATION,
      easing: 'cubic-bezier(0.45, 0, 0.55, 1)',
    },
  }
}
