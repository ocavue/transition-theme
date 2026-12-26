<script lang="ts">
  import { handleToggleClick } from 'transition-theme'
  import {
    preloadToggleAnimation,
    type ThemeToggleProps,
  } from 'transition-theme/svelte/internal'

  let { animation, onclick, children, ...rest }: ThemeToggleProps = $props()

  $effect(() => {
    preloadToggleAnimation(animation)
  })

  const handleClick: ThemeToggleProps['onclick'] = (event) => {
    onclick?.(event)
    if (!event.defaultPrevented) {
      handleToggleClick(event, animation)
    }
  }
</script>

<button type="button" {...rest} onclick={handleClick}>
  {@render children?.()}
</button>
