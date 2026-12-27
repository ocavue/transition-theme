import type { Template } from './lines.ts'

export function viteConfig(importPlugin?: string, plugin?: string): Template {
  return () => [
    importPlugin ?? false,
    `import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [`,
    plugin ? `    ${plugin},` : false,
    `    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }], // [!code highlight]
    },
  ],
})`,
  ]
}
