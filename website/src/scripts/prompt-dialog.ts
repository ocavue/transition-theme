const dialog = document.querySelector<HTMLDialogElement>('[data-prompt-dialog]')
const openButton = document.querySelector('[data-prompt-open]')
const copyButton = dialog?.querySelector<HTMLElement>('[data-copy]')

async function copySilently(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    return
  }
}

openButton?.addEventListener('click', () => {
  dialog?.showModal()
  void copySilently(copyButton?.dataset.copy ?? '')
})

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close()
})
