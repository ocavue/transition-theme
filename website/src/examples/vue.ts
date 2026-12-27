import type { AnimationInfo } from '../components/animations.ts'

import { importAnimation, type Template } from './lines.ts'

function openVueToggle({ name, exportName, preset }: AnimationInfo): string {
  const animation = preset
    ? `animation="${name}"`
    : `:animation="${exportName}"`
  return `  <ThemeToggle ${animation} aria-label="Toggle theme">`
}

export const vueApp: Template = (animation) => [
  `<script setup lang="ts">
import { ThemeIcon, ThemeToggle } from 'transition-theme/vue'`,
  !animation.preset && ``,
  importAnimation(animation),
  `</script>

<template>
  <!-- [!code highlight:start] -->`,
  openVueToggle(animation),
  `  <!-- [!code highlight:end] -->
    <ThemeIcon />
  </ThemeToggle>
</template>`,
]

export const nuxtApp: Template = (animation) => [
  `<script setup lang="ts">
import { themeScript } from 'transition-theme'
import { ThemeIcon, ThemeToggle } from 'transition-theme/vue'
`,
  importAnimation(animation),
  !animation.preset && ``,
  `// [!code highlight:start]
useHead({ script: [{ innerHTML: themeScript }] })
// [!code highlight:end]
</script>

<template>
  <!-- [!code highlight:start] -->`,
  openVueToggle(animation),
  `  <!-- [!code highlight:end] -->
    <ThemeIcon />
  </ThemeToggle>
  <NuxtPage />
</template>`,
]
