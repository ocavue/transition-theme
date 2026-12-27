import { astroLayout } from './astro.ts'
import { jsxApp } from './jsx.ts'
import { mergeAnimations, type ExampleLine, type Template } from './lines.ts'
import {
  nextButton,
  nextLayout,
  reactRouterRoot,
  tanstackRoot,
} from './react.ts'
import { svelteApp, svelteKitLayout } from './svelte.ts'
import { viteConfig } from './vite.ts'
import { nuxtApp, vueApp } from './vue.ts'
import { webPage } from './web.ts'

export type ExampleEntry =
  'astro' | 'preact' | 'react' | 'solid' | 'svelte' | 'vue' | 'web'

export interface ExampleFile {
  path: string
  lang: 'astro' | 'html' | 'svelte' | 'ts' | 'tsx' | 'vue'
  lines: ExampleLine[]
}

export interface Example {
  id: string
  name: string
  entry: ExampleEntry
  files: ExampleFile[]
  /**
   * The directory of the file that holds a custom animation.
   */
  animationDirectory: string
}

function file(
  path: string,
  lang: ExampleFile['lang'],
  template: Template,
): ExampleFile {
  return { path, lang, lines: mergeAnimations(template) }
}

function viteConfigFile(importPlugin?: string, plugin?: string): ExampleFile {
  return file('vite.config.ts', 'ts', viteConfig(importPlugin, plugin))
}

export const examples: Example[] = [
  {
    id: 'react',
    name: 'React',
    entry: 'react',
    files: [
      file('src/App.tsx', 'tsx', jsxApp('react')),
      viteConfigFile(`import react from '@vitejs/plugin-react'`, 'react()'),
    ],
    animationDirectory: 'src/',
  },
  {
    id: 'next',
    name: 'Next.js',
    entry: 'react',
    files: [
      file('app/layout.tsx', 'tsx', nextLayout),
      file('app/theme-button.tsx', 'tsx', nextButton),
    ],
    animationDirectory: 'app/',
  },
  {
    id: 'react-router',
    name: 'React Router',
    entry: 'react',
    files: [file('app/root.tsx', 'tsx', reactRouterRoot)],
    animationDirectory: 'app/',
  },
  {
    id: 'tanstack-start',
    name: 'TanStack Start',
    entry: 'react',
    files: [file('src/routes/__root.tsx', 'tsx', tanstackRoot)],
    animationDirectory: 'src/',
  },
  {
    id: 'vue',
    name: 'Vue',
    entry: 'vue',
    files: [
      file('src/App.vue', 'vue', vueApp),
      viteConfigFile(`import vue from '@vitejs/plugin-vue'`, 'vue()'),
    ],
    animationDirectory: 'src/',
  },
  {
    id: 'nuxt',
    name: 'Nuxt',
    entry: 'vue',
    files: [file('app/app.vue', 'vue', nuxtApp)],
    animationDirectory: 'app/',
  },
  {
    id: 'svelte',
    name: 'Svelte',
    entry: 'svelte',
    files: [
      file('src/App.svelte', 'svelte', svelteApp),
      viteConfigFile(
        `import { svelte } from '@sveltejs/vite-plugin-svelte'`,
        'svelte()',
      ),
    ],
    animationDirectory: 'src/',
  },
  {
    id: 'sveltekit',
    name: 'SvelteKit',
    entry: 'svelte',
    files: [file('src/routes/+layout.svelte', 'svelte', svelteKitLayout)],
    animationDirectory: 'src/routes/',
  },
  {
    id: 'astro',
    name: 'Astro',
    entry: 'astro',
    files: [file('src/layouts/layout.astro', 'astro', astroLayout)],
    animationDirectory: 'src/layouts/',
  },
  {
    id: 'preact',
    name: 'Preact',
    entry: 'preact',
    files: [
      file('src/App.tsx', 'tsx', jsxApp('preact')),
      viteConfigFile(`import preact from '@preact/preset-vite'`, 'preact()'),
    ],
    animationDirectory: 'src/',
  },
  {
    id: 'solid',
    name: 'Solid',
    entry: 'solid',
    files: [
      file('src/App.tsx', 'tsx', jsxApp('solid')),
      viteConfigFile(`import solid from '@solidjs/vite-plugin'`, 'solid()'),
    ],
    animationDirectory: 'src/',
  },
  {
    id: 'web',
    name: 'Web Component',
    entry: 'web',
    files: [file('index.html', 'html', webPage), viteConfigFile()],
    animationDirectory: '',
  },
]
