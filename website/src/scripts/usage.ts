import { handleToggleClick } from 'transition-theme'
import type { ThemeToggleElement } from 'transition-theme/web'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from './selection.ts'

function updateLiveToggles(): void {
  const animation = resolveAnimation(getSelectedAnimation()) ?? null
  for (const toggle of document.querySelectorAll<ThemeToggleElement>(
    'transition-theme-toggle[data-live-toggle]',
  )) {
    toggle.animation = animation
  }
}

for (const toggle of document.querySelectorAll<HTMLButtonElement>(
  'button[data-live-toggle]',
)) {
  toggle.addEventListener('click', (event) => {
    event.preventDefault()
    handleToggleClick(event, resolveAnimation(getSelectedAnimation()))
  })
}

subscribeSelection(updateLiveToggles)
updateLiveToggles()
