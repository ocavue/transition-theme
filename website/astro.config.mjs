import preact from '@astrojs/preact'
import react from '@astrojs/react'
import solid from '@astrojs/solid-js'
import svelte from '@astrojs/svelte'
import vue from '@astrojs/vue'
import { defineConfig, fontProviders } from 'astro/config'

import { SITE_URL } from './src/site.ts'

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
  integrations: [
    react({ include: ['**/*-react.tsx'] }),
    preact({ include: ['**/*-preact.tsx'] }),
    solid({ include: ['**/*-solid.tsx'] }),
    svelte(),
    vue(),
  ],
})
