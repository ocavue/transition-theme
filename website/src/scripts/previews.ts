import type { AnimationGeometry, AnimationLayerSpec } from 'transition-theme'

import { previewAnimations } from '../animations/previews.ts'

function getGeometry(preview: HTMLElement): AnimationGeometry {
  const { width, height, left, top } = preview.getBoundingClientRect()
  const toggle = preview.querySelector('.toggle')?.getBoundingClientRect()
  return {
    width,
    height,
    x: toggle ? toggle.left + toggle.width / 2 - left : width / 2,
    y: toggle ? toggle.top + toggle.height / 2 - top : height / 2,
  }
}

function animateLayer(
  element: HTMLElement,
  layer: AnimationLayerSpec | undefined,
): Animation[] {
  if (!layer) return []
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  const { keyframes, ...timing } = layer
  const animation = element.animate(keyframes, {
    ...timing,
    ...(reducedMotion ? { duration: 0 } : {}),
    fill: 'backwards',
  })
  return [animation]
}

for (const preview of document.querySelectorAll<HTMLElement>(
  '[data-preview]',
)) {
  const animation = previewAnimations[preview.dataset.preview ?? '']
  const oldLayer = preview.querySelector<HTMLElement>('.old')
  const nextLayer = preview.querySelector<HTMLElement>('.next')
  if (!animation || !oldLayer || !nextLayer) continue

  const tile = preview.closest<HTMLElement>('[data-animation-tile]') ?? preview
  let animations: Animation[] | undefined

  const setPlaybackRate = (playbackRate: 1 | -1) => {
    for (const animation of animations ?? []) {
      animation.playbackRate = playbackRate
    }
  }

  const play = () => {
    if (animations) {
      setPlaybackRate(1)
      return
    }
    preview.dataset.playing = ''
    const spec = animation(getGeometry(preview))
    animations = [
      ...animateLayer(oldLayer, spec.old),
      ...animateLayer(nextLayer, spec.new),
    ]
    for (const animation of animations) animation.onfinish = clearIfReversed
  }

  const clearIfReversed = () => {
    const reversed = animations?.every((animation) => {
      return animation.playbackRate < 0 && animation.playState === 'finished'
    })
    if (!animations || !reversed) return
    for (const animation of animations) animation.cancel()
    animations = undefined
    delete preview.dataset.playing
  }

  const maybeReverse = () => {
    requestAnimationFrame(() => {
      if (!tile.matches(':hover') && !tile.matches(':focus-visible')) {
        setPlaybackRate(-1)
        clearIfReversed()
      }
    })
  }

  tile.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') play()
  })
  tile.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') maybeReverse()
  })
  tile.addEventListener('focusin', () => {
    if (tile.matches(':focus-visible')) play()
  })
  tile.addEventListener('focusout', maybeReverse)
}
