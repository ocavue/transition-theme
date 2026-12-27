import { handleToggleClick } from 'transition-theme'
import type { ThemeToggleElement } from 'transition-theme/web'

import {
  getSelectedAnimation,
  resolveAnimation,
  subscribeSelection,
} from './selection.ts'

function showSelectedCode(selected: string): void {
  for (const element of document.querySelectorAll<HTMLElement>(
    '[data-for-animation]',
  )) {
    element.hidden = element.dataset.forAnimation !== selected
  }

  for (const block of document.querySelectorAll('[data-code]')) {
    const lines = Array.from(block.querySelectorAll<HTMLElement>('.line'))
    const button = block.querySelector<HTMLElement>('[data-copy]')
    if (!button) continue
    button.dataset.copy = lines
      .filter((line) => !line.hidden)
      .map((line) => line.textContent)
      .join('\n')
  }
}

function showAnimationFile(selected: string): void {
  const template = document.querySelector<HTMLTemplateElement>(
    `template[data-animation-code="${CSS.escape(selected)}"]`,
  )
  for (const tab of document.querySelectorAll<HTMLElement>(
    '[data-animation-directory]',
  )) {
    const panelId = tab.getAttribute('aria-controls') ?? ''
    const code = template?.content.cloneNode(true)
    tab.hidden = !code
    tab.textContent = `${tab.dataset.animationDirectory}${selected}.ts`
    document.getElementById(panelId)?.replaceChildren(...(code ? [code] : []))
  }
}

function updateLiveToggles(selected: string): void {
  for (const toggle of document.querySelectorAll<ThemeToggleElement>(
    'transition-theme-toggle[data-live-toggle]',
  )) {
    toggle.animation = resolveAnimation(selected) ?? null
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

function showSelection(): void {
  const selected = getSelectedAnimation()
  showSelectedCode(selected)
  showAnimationFile(selected)
  updateLiveToggles(selected)
}

subscribeSelection(showSelection)
showSelection()
