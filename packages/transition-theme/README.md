# transition-theme

[![NPM version](https://img.shields.io/npm/v/transition-theme?color=a1b858&label=)](https://www.npmjs.com/package/transition-theme)

A light and dark theme toggle with animated [view transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), for Astro, React, Preact, Vue, Solid, Svelte, and plain HTML.

[![The page changes between the light and the dark theme with eight different animations](https://transition-theme.ocavue.com/banner.svg)](https://transition-theme.ocavue.com)

**[Try every animation →](https://transition-theme.ocavue.com)**

- **33 animations**, loaded on demand. Or write your own.
- **No flash on load.** The theme applies before the first paint.
- **Follows the system theme** until the user picks one, then remembers the choice.

## Let an AI agent do it

Copy this prompt and give it to your coding agent:

```text
Read https://transition-theme.ocavue.com/llms.txt
and add a light and dark theme toggle to my website
with npm package `transition-theme`.
```

## Install

```bash
npm install transition-theme
```

## Usage

Put the theme script in the `<head>`, and a `ThemeToggle` anywhere on the page. Pick your framework:

<details>
<summary><b>React (Vite)</b></summary>

`src/App.tsx`:

```tsx
import { ThemeIcon, ThemeToggle } from 'transition-theme/react'

export default function App() {
  return (
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
  )
}
```

`vite.config.ts`:

```ts
import react from '@vitejs/plugin-react'
import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})
```

</details>

<details>
<summary><b>Next.js</b></summary>

`app/layout.tsx`:

```tsx
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/react'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeToggle animation="ripple" aria-label="Toggle theme">
          <ThemeIcon />
        </ThemeToggle>
        {children}
      </body>
    </html>
  )
}
```

With the Pages Router, put `ThemeScript` in `pages/_document.tsx`, and `ThemeToggle` in any page:

`pages/_document.tsx`:

```tsx
import { Head, Html, Main, NextScript } from 'next/document'
import { ThemeScript } from 'transition-theme/react'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <ThemeScript />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
```

</details>

<details>
<summary><b>React Router</b></summary>

`app/root.tsx`:

```tsx
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/react'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <Meta />
        <Links />
      </head>
      <body>
        <ThemeToggle animation="ripple" aria-label="Toggle theme">
          <ThemeIcon />
        </ThemeToggle>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}
```

</details>

<details>
<summary><b>TanStack Start</b></summary>

`src/routes/__root.tsx`:

```tsx
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/react'

export const Route = createRootRoute({ shellComponent: RootDocument })

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <HeadContent />
      </head>
      <body>
        <ThemeToggle animation="ripple" aria-label="Toggle theme">
          <ThemeIcon />
        </ThemeToggle>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
```

</details>

<details>
<summary><b>Vue (Vite)</b></summary>

`src/App.vue`:

```vue
<script setup lang="ts">
import { ThemeIcon, ThemeToggle } from 'transition-theme/vue'
</script>

<template>
  <ThemeToggle animation="ripple" aria-label="Toggle theme">
    <ThemeIcon />
  </ThemeToggle>
</template>
```

`vite.config.ts`:

```ts
import vue from '@vitejs/plugin-vue'
import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})
```

</details>

<details>
<summary><b>Nuxt</b></summary>

`app/app.vue`:

```vue
<script setup lang="ts">
import { themeScript } from 'transition-theme'
import { ThemeIcon, ThemeToggle } from 'transition-theme/vue'

useHead({ script: [{ innerHTML: themeScript }] })
</script>

<template>
  <ThemeToggle animation="ripple" aria-label="Toggle theme">
    <ThemeIcon />
  </ThemeToggle>
  <NuxtPage />
</template>
```

</details>

<details>
<summary><b>Svelte (Vite)</b></summary>

`src/App.svelte`:

```svelte
<script lang="ts">
  import { ThemeIcon, ThemeToggle } from 'transition-theme/svelte'
</script>

<ThemeToggle animation="ripple" aria-label="Toggle theme">
  <ThemeIcon />
</ThemeToggle>
```

`vite.config.ts`:

```ts
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    svelte(),
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})
```

</details>

<details>
<summary><b>SvelteKit</b></summary>

`src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/svelte'

  let { children } = $props()
</script>

<svelte:head>
  <ThemeScript />
</svelte:head>

<ThemeToggle animation="ripple" aria-label="Toggle theme">
  <ThemeIcon />
</ThemeToggle>

{@render children()}
```

</details>

<details>
<summary><b>Astro</b></summary>

`src/layouts/layout.astro`:

```astro
---
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/astro'
---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
    <slot />
  </body>
</html>
```

</details>

<details>
<summary><b>Preact (Vite)</b></summary>

`src/App.tsx`:

```tsx
import { ThemeIcon, ThemeToggle } from 'transition-theme/preact'

export default function App() {
  return (
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
  )
}
```

`vite.config.ts`:

```ts
import preact from '@preact/preset-vite'
import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    preact(),
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})
```

</details>

<details>
<summary><b>Solid (Vite)</b></summary>

`src/App.tsx`:

```tsx
import { ThemeIcon, ThemeToggle } from 'transition-theme/solid'

export default function App() {
  return (
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
  )
}
```

`vite.config.ts`:

```ts
import solid from '@solidjs/vite-plugin'
import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    solid(),
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})
```

</details>

<details>
<summary><b>Web Component (Vite)</b></summary>

`index.html`:

```html
<transition-theme-toggle animation="ripple" aria-label="Toggle theme">
  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme/web'

  registerCustomElement()
</script>
```

`vite.config.ts`:

```ts
import { themeScript } from 'transition-theme'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'theme-script',
      transformIndexHtml: () => [{ tag: 'script', children: themeScript }],
    },
  ],
})
```

</details>

## Style the dark theme

The toggle updates the `<html>` element:

- Light: `<html data-theme="light" style="color-scheme: light">`
- Dark: `<html class="dark" data-theme="dark" style="color-scheme: dark">`

Use `.dark` or `[data-theme='dark']` in your CSS:

```css
:root {
  --background: white;
}

.dark {
  --background: black;
}
```

In Tailwind CSS, `dark:` follows the system theme by default. Add this line to make it follow the toggle:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

## Use your own icon

`ThemeIcon` is optional. Put your own icons in the button:

```tsx
<ThemeToggle aria-label="Toggle theme">
  <Sun className="icon-light" />
  <Moon className="icon-dark" />
</ThemeToggle>
```

Then show one icon in each theme:

```css
:root.dark .icon-light,
:root:not(.dark) .icon-dark {
  display: none;
}
```

## Animations

Set the `animation` prop to a name. [Try them all →](https://transition-theme.ocavue.com)

A browser without view transitions changes the theme at once.

**A shape grows over the page**

- `ripple` (default): a circle with a soft edge
- `circle`: a circle with a sharp edge
- `diamond`, `hexagon`, `square`, `heart`: other shapes
- `sparkle`: a four-pointed star that pauses, then fills the page
- `clock`: a clock hand that sweeps around once
- `mosaic`: tiles that appear one after another
- `scanline`: a line that opens up and down
- `split`: a gap that opens to the left and the right
- `liquid-pools`: two pools of liquid that spread and merge
- `sonar-ping`: thin rings that race ahead of a circle
- `polka-dots`: dots that swell until they touch

**An edge moves across the page**

- `wipe`: a sharp edge from the side closer to the click
- `sweep`: a soft edge from the side closer to the click
- `diagonal`: a slanted edge from the corner closest to the click

**A pattern fills the page**

- `liquid-fill`: liquid that sloshes up from the bottom
- `halftone-wave`: comic-print dots that grow from the left to the right
- `venetian-blinds`: slats that open one after another
- `wave-blinds`: strips that drop one after another
- `zipper`: two rows of teeth that close from the left to the right
- `bubble-pop`: bubbles that pop open at random places
- `xor-discs`: discs that switch the theme again where they overlap

**The whole page changes**

- `blur`: the old theme blurs into the new one
- `zoom`: the new theme zooms in
- `page-turn`: the old theme turns over like the page of a book
- `card-flip`: the page flips over like a card
- `cube-turn`: the page turns like a cube
- `whip-pan`: the camera whips to the side
- `eye-blink`: an eye closes on the old theme and opens on the new one
- `fade`: a cross-fade
- `none`: no animation

### Options

Pass an object to change how an animation plays:

```tsx
<ThemeToggle
  animation={{
    name: 'circle',
    duration: 800, // In milliseconds
    easing: 'ease-out', // Any CSS easing function
    origin: 'center', // Start at the "center" of the page or at the "pointer"
    reverse: true, // Close the shape over the old theme
  }}
/>
```

- `duration` and `easing` work with every animation except `fade` and `none`.
- `origin` works with every shape and with `zoom`. The default is `"center"` for `polka-dots`, `sparkle`, and `zoom`, and `"pointer"` for the others.
- `reverse` works with every animation except `blur`, `eye-blink`, `fade`, and `none`.

### Your own animation

Return [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate) keyframes for the `old` theme, the `new` theme, or both:

```tsx
import type { TransitionAnimation } from 'transition-theme'

const drop: TransitionAnimation = ({ width, height, x, y }) => ({
  new: {
    keyframes: { transform: [`translateY(-${height}px)`, 'translateY(0)'] },
    duration: 400,
    easing: 'ease-out',
  },
})
```

```tsx
<ThemeToggle animation={drop} />
```

`width` and `height` are the size of the page. `x` and `y` are the click point.

- **Next.js App Router:** render the toggle in a `'use client'` file.
- **Astro:** call `handleToggleClick(event, drop)` in a `click` listener on your own button.
- **Web Component:** set the `animation` property of the element.

## API

<details>
<summary><b>Read the theme</b></summary>

`useTheme()` returns what the user prefers: `"light"`, `"dark"`, or `"system"`. `useDisplayTheme()` returns what the page shows: `"light"` or `"dark"`.

React and Preact:

```tsx
import { useDisplayTheme, useTheme } from 'transition-theme/react'

function ThemeStatus() {
  const theme = useTheme()
  const displayTheme = useDisplayTheme()
  return (
    <p>
      {theme}, {displayTheme}
    </p>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { useDisplayTheme, useTheme } from 'transition-theme/vue'

const theme = useTheme()
const displayTheme = useDisplayTheme()
</script>

<template>
  <p>{{ theme }}, {{ displayTheme }}</p>
</template>
```

Svelte:

```svelte
<script lang="ts">
  import { useDisplayTheme, useTheme } from 'transition-theme/svelte'

  const theme = useTheme()
  const displayTheme = useDisplayTheme()
</script>

<p>{theme.current}, {displayTheme.current}</p>
```

Solid:

```tsx
import { useDisplayTheme, useTheme } from 'transition-theme/solid'

function ThemeStatus() {
  const theme = useTheme()
  const displayTheme = useDisplayTheme()
  return (
    <p>
      {theme()}, {displayTheme()}
    </p>
  )
}
```

Without a framework:

```ts
import {
  getDisplayTheme,
  getTheme,
  subscribeThemeChange,
} from 'transition-theme'

const unsubscribe = subscribeThemeChange(() => {
  console.log(getTheme(), getDisplayTheme())
})
```

</details>

<details>
<summary><b>Change the theme</b></summary>

These functions work in every framework:

```ts
import {
  handleToggleClick,
  setTheme,
  setThemeAt,
  toggleTheme,
  toggleThemeAt,
} from 'transition-theme'

// Change the theme at once
setTheme('system')
toggleTheme()

// Play an animation from a point on the page
setThemeAt('dark', x, y, 'circle')
toggleThemeAt(x, y, 'circle')

// Make your own button work like `ThemeToggle`
button.addEventListener('click', (event) => {
  handleToggleClick(event, 'circle')
})
```

The choice is saved in `localStorage` under `theme-toggle`.

</details>

<details>
<summary><b>Set a Content Security Policy</b></summary>

Pass a nonce to the inline script:

```tsx
<ThemeScript nonce={nonce} />
```

Or allow it by its hash:

```ts
import { themeScriptHash } from 'transition-theme'

const policy = `script-src 'self' '${themeScriptHash}'`
```

`ThemeIcon` has an inline `<style>`. If your `style-src` blocks it, use your own icon.

</details>

## License

MIT
