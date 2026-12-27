import type { AnimationInfo } from '../components/animations.ts'

import { importAnimation, openToggle, type Template } from './lines.ts'

function importInScript(animation: AnimationInfo): string | false {
  const code = importAnimation(animation)
  return code && `\n  ${code}`
}

export const svelteApp: Template = (animation) => [
  `<script lang="ts">
  import { ThemeIcon, ThemeToggle } from 'transition-theme/svelte'`,
  importInScript(animation),
  `</script>

<!-- [!code highlight:start] -->`,
  openToggle(animation),
  `<!-- [!code highlight:end] -->
  <ThemeIcon />
</ThemeToggle>`,
]

export const svelteKitLayout: Template = (animation) => [
  `<script lang="ts">
  import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/svelte'`,
  importInScript(animation),
  `
  let { children } = $props()
</script>

<svelte:head>
  <!-- [!code highlight:start] -->
  <ThemeScript />
  <!-- [!code highlight:end] -->
</svelte:head>

<!-- [!code highlight:start] -->`,
  openToggle(animation),
  `<!-- [!code highlight:end] -->
  <ThemeIcon />
</ThemeToggle>

{@render children()}`,
]
