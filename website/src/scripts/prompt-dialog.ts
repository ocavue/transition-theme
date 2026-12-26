import { copy } from './copy.ts'

const dialog = document.querySelector<HTMLDialogElement>('[data-prompt-dialog]')
const openButton = document.querySelector('[data-prompt-open]')
const copyButton = dialog?.querySelector<HTMLElement>('[data-copy]')

openButton?.addEventListener('click', () => {
  dialog?.showModal()
  if (copyButton) void copy(copyButton)
})

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close()
})
