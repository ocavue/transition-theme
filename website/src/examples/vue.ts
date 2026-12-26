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
import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/vue'`,
  !animation.preset && ``,
  importAnimation(animation),
  `</script>

<template>`,
  openVueToggle(animation),
  `    <ThemeIcon />
  </ThemeToggle>
</template>`,
]

export const nuxtApp: Template = (animation) => [
  `<script setup lang="ts">
import { themeScript } from 'transition-theme-toggle'
import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/vue'
`,
  importAnimation(animation),
  !animation.preset && ``,
  `useHead({ script: [{ innerHTML: themeScript }] })
</script>

<template>`,
  openVueToggle(animation),
  `    <ThemeIcon />
  </ThemeToggle>
  <NuxtPage />
</template>`,
]
