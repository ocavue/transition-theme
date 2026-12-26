import type { Template } from './lines.ts'

export const webPage: Template = ({ name, exportName, preset }) => [
  preset
    ? `<transition-theme-toggle animation="${name}" aria-label="Toggle theme">`
    : `<transition-theme-toggle aria-label="Toggle theme">`,
  `  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme-toggle/web'`,
  !preset && `\n  import { ${exportName} } from './${name}.js'`,
  `
  registerCustomElement()`,
  !preset &&
    `
  for (const toggle of document.querySelectorAll('transition-theme-toggle')) {
    toggle.animation = ${exportName}
  }`,
  `</script>`,
]
