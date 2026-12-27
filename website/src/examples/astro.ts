import { openToggle, type Template } from './lines.ts'

export const astroLayout: Template = (animation) => [
  `---`,
  animation.preset
    ? `import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/astro'`
    : `import { ThemeIcon, ThemeScript } from 'transition-theme/astro'`,
  `---

<html lang="en">
  <head>
    <!-- [!code highlight:start] -->
    <ThemeScript />
    <!-- [!code highlight:end] -->
  </head>
  <body>`,
  animation.preset
    ? `    <!-- [!code highlight:start] -->
${openToggle(animation, '    ')}
    <!-- [!code highlight:end] -->
      <ThemeIcon />
    </ThemeToggle>`
    : `    <!-- [!code highlight:start] -->
    <button type="button" id="theme-toggle" aria-label="Toggle theme">
    <!-- [!code highlight:end] -->
      <ThemeIcon />
    </button>`,
  `    <slot />`,
  !animation.preset &&
    `
    <script>
      import { handleToggleClick } from 'transition-theme'

      import { ${animation.exportName} } from './${animation.name}.ts' // [!code highlight]

      const toggle = document.getElementById('theme-toggle')
      toggle?.addEventListener('click', (event) => {
        // [!code highlight:start]
        handleToggleClick(event, ${animation.exportName})
        // [!code highlight:end]
      })
    </script>`,
  `  </body>
</html>`,
]
