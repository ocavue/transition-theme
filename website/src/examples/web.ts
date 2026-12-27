import type { Template } from './lines.ts'

export const webPage: Template = ({ name, exportName, preset }) => [
  `<!-- [!code highlight:start] -->`,
  preset
    ? `<transition-theme-toggle animation="${name}" aria-label="Toggle theme">`
    : `<transition-theme-toggle aria-label="Toggle theme">`,
  `<!-- [!code highlight:end] -->
  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme/web'`,
  !preset &&
    `\n  import { ${exportName} } from './${name}.ts' // [!code highlight]`,
  `
  registerCustomElement()`,
  !preset &&
    `
  for (const toggle of document.querySelectorAll('transition-theme-toggle')) {
    // [!code highlight:start]
    toggle.animation = ${exportName}
    // [!code highlight:end]
  }`,
  `</script>`,
]
