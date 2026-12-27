import { trackIndicator } from './segmented.ts'
import { getSelectedAnimation, subscribeSelection } from './selection.ts'

const KEY_STEPS: Partial<Record<string, number>> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
}

function setupTabs(tablist: HTMLElement): void {
  const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"]'))

  const getSelected = () => {
    return tablist.querySelector<HTMLElement>('[aria-selected="true"]')
  }
  const moveIndicator = trackIndicator(tablist, getSelected)

  const select = (selected: HTMLElement) => {
    for (const tab of tabs) {
      const active = tab === selected
      const panelId = tab.getAttribute('aria-controls') ?? ''
      tab.setAttribute('aria-selected', String(active))
      tab.tabIndex = active ? 0 : -1
      document.getElementById(panelId)?.toggleAttribute('data-active', active)
    }
    moveIndicator()
  }

  const activate = (tab: HTMLElement) => {
    select(tab)
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  const showAnimationTab = () => {
    const animation = getSelected()?.dataset.forAnimation
    const selected = getSelectedAnimation()
    if (!animation || animation === selected) return
    const tab =
      tabs.find((tab) => tab.dataset.forAnimation === selected) ?? tabs[0]
    if (tab) select(tab)
  }

  const getTarget = (
    key: string,
    current: HTMLElement,
  ): HTMLElement | undefined => {
    const visible = tabs.filter((tab) => tab.checkVisibility())
    if (key === 'Home') return visible[0]
    if (key === 'End') return visible.at(-1)
    const step = KEY_STEPS[key]
    if (step === undefined) return undefined
    const index = visible.indexOf(current) + step + visible.length
    return visible[index % visible.length]
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => activate(tab))
    tab.addEventListener('keydown', (event) => {
      const target = getTarget(event.key, tab)
      if (!target) return
      event.preventDefault()
      activate(target)
      target.focus()
    })
  }

  subscribeSelection(showAnimationTab)
}

for (const tablist of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  setupTabs(tablist)
}
