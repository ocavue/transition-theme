import { astroLayout } from './astro.ts'
import { customAnimationLines } from './custom.ts'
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
  animation?: string
}

export interface Example {
  id: string
  name: string
  entry: ExampleEntry
  files: ExampleFile[]
}

function file(
  path: string,
  lang: ExampleFile['lang'],
  template: Template,
): ExampleFile {
  return { path, lang, lines: mergeAnimations(template) }
}

function animationFiles(directory = ''): ExampleFile[] {
  return Object.entries(customAnimationLines).map(([animation, lines]) => ({
    path: `${directory}${animation}.ts`,
    lang: 'ts',
    lines,
    animation,
  }))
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
      ...animationFiles('src/'),
      viteConfigFile(`import react from '@vitejs/plugin-react'`, 'react()'),
    ],
  },
  {
    id: 'next',
    name: 'Next.js',
    entry: 'react',
    files: [
      file('app/layout.tsx', 'tsx', nextLayout),
      file('app/theme-button.tsx', 'tsx', nextButton),
      ...animationFiles('app/'),
    ],
  },
  {
    id: 'react-router',
    name: 'React Router',
    entry: 'react',
    files: [
      file('app/root.tsx', 'tsx', reactRouterRoot),
      ...animationFiles('app/'),
    ],
  },
  {
    id: 'tanstack-start',
    name: 'TanStack Start',
    entry: 'react',
    files: [
      file('src/routes/__root.tsx', 'tsx', tanstackRoot),
      ...animationFiles('src/'),
    ],
  },
  {
    id: 'vue',
    name: 'Vue',
    entry: 'vue',
    files: [
      file('src/App.vue', 'vue', vueApp),
      ...animationFiles('src/'),
      viteConfigFile(`import vue from '@vitejs/plugin-vue'`, 'vue()'),
    ],
  },
  {
    id: 'nuxt',
    name: 'Nuxt',
    entry: 'vue',
    files: [file('app/app.vue', 'vue', nuxtApp), ...animationFiles('app/')],
  },
  {
    id: 'svelte',
    name: 'Svelte',
    entry: 'svelte',
    files: [
      file('src/App.svelte', 'svelte', svelteApp),
      ...animationFiles('src/'),
      viteConfigFile(
        `import { svelte } from '@sveltejs/vite-plugin-svelte'`,
        'svelte()',
      ),
    ],
  },
  {
    id: 'sveltekit',
    name: 'SvelteKit',
    entry: 'svelte',
    files: [
      file('src/routes/+layout.svelte', 'svelte', svelteKitLayout),
      ...animationFiles('src/routes/'),
    ],
  },
  {
    id: 'astro',
    name: 'Astro',
    entry: 'astro',
    files: [
      file('src/layouts/layout.astro', 'astro', astroLayout),
      ...animationFiles('src/layouts/'),
    ],
  },
  {
    id: 'preact',
    name: 'Preact',
    entry: 'preact',
    files: [
      file('src/App.tsx', 'tsx', jsxApp('preact')),
      ...animationFiles('src/'),
      viteConfigFile(`import preact from '@preact/preset-vite'`, 'preact()'),
    ],
  },
  {
    id: 'solid',
    name: 'Solid',
    entry: 'solid',
    files: [
      file('src/App.tsx', 'tsx', jsxApp('solid')),
      ...animationFiles('src/'),
      viteConfigFile(`import solid from '@solidjs/vite-plugin'`, 'solid()'),
    ],
  },
  {
    id: 'web',
    name: 'Web Component',
    entry: 'web',
    files: [
      file('index.html', 'html', webPage),
      ...animationFiles(),
      viteConfigFile(),
    ],
  },
]
