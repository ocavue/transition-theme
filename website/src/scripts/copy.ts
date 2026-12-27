const COPIED_MS = 1600

const timers = new WeakMap<HTMLElement, number>()

function getText(button: HTMLElement): string {
  const code = button.closest('[data-code]')
  if (!code) return button.dataset.copy ?? ''
  return Array.from(code.querySelectorAll('[data-active] .line'))
    .filter((line) => line.checkVisibility())
    .map((line) => line.textContent)
    .join('\n')
}

async function copy(button: HTMLElement): Promise<void> {
  try {
    await navigator.clipboard.writeText(getText(button))
  } catch {
    return
  }

  const status = button.querySelector('[data-copy-status]')
  button.dataset.copied = ''
  if (status) status.textContent = 'Copied'

  window.clearTimeout(timers.get(button))
  timers.set(
    button,
    window.setTimeout(() => {
      delete button.dataset.copied
      if (status) status.textContent = ''
    }, COPIED_MS),
  )
}

for (const button of document.querySelectorAll<HTMLElement>('[data-copy]')) {
  button.addEventListener('click', () => void copy(button))
}
