import { openToggle, type Template } from './lines.ts'

export const astroLayout: Template = (animation) => [
  `---`,
  animation.preset
    ? `import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/astro'`
    : `import { ThemeIcon, ThemeScript } from 'transition-theme-toggle/astro'`,
  `---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>`,
  animation.preset
    ? `${openToggle(animation, '    ')}
      <ThemeIcon />
    </ThemeToggle>`
    : `    <button type="button" id="theme-toggle" aria-label="Toggle theme">
      <ThemeIcon />
    </button>`,
  `    <slot />`,
  !animation.preset &&
    `
    <script>
      import { handleToggleClick } from 'transition-theme-toggle'

      import { ${animation.exportName} } from './${animation.name}'

      const toggle = document.getElementById('theme-toggle')
      toggle?.addEventListener('click', (event) => {
        handleToggleClick(event, ${animation.exportName})
      })
    </script>`,
  `  </body>
</html>`,
]
