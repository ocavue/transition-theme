import type { Template } from './lines.ts'

export function viteConfig(importPlugin: string, plugin: string): Template {
  return () => [
    `${importPlugin}
import { themeScript } from 'transition-theme-toggle'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    ${plugin},
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})`,
  ]
}
