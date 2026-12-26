import type { AnimationInfo } from '../components/animations.ts'

import { importAnimation, openToggle, type Template } from './lines.ts'

function importInScript(animation: AnimationInfo): string | false {
  const code = importAnimation(animation)
  return code && `\n  ${code}`
}

export const svelteApp: Template = (animation) => [
  `<script lang="ts">
  import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/svelte'`,
  importInScript(animation),
  `</script>
`,
  openToggle(animation),
  `  <ThemeIcon />
</ThemeToggle>`,
]

export const svelteKitLayout: Template = (animation) => [
  `<script lang="ts">
  import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/svelte'`,
  importInScript(animation),
  `
  let { children } = $props()
</script>

<svelte:head>
  <ThemeScript />
</svelte:head>
`,
  openToggle(animation),
  `  <ThemeIcon />
</ThemeToggle>

{@render children()}`,
]
