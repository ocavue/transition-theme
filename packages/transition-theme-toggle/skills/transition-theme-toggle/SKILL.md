---
name: transition-theme-toggle
description: Add a light and dark theme toggle with an animated view transition to a web page, with the transition-theme-toggle npm package. Use when you add or change a theme toggle, dark mode, or a theme transition animation in an Astro, React, Next.js, React Router, TanStack Start, Preact, Vue, Nuxt, Solid, Svelte, SvelteKit, or plain HTML project.
---

# transition-theme-toggle

`transition-theme-toggle` is an npm package. It toggles a page between a light and a dark theme, and it plays an animation with the [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API).

## Add the toggle to a project

1. Install the package with the package manager of the project, for example `npm install transition-theme-toggle`.
2. Find the framework of the project. Import from the entry of that framework:

   | Framework                                    | Entry                            |
   | -------------------------------------------- | -------------------------------- |
   | Astro                                        | `transition-theme-toggle/astro`  |
   | React, Next.js, React Router, TanStack Start | `transition-theme-toggle/react`  |
   | Preact                                       | `transition-theme-toggle/preact` |
   | Vue, Nuxt                                    | `transition-theme-toggle/vue`    |
   | Solid                                        | `transition-theme-toggle/solid`  |
   | Svelte, SvelteKit                            | `transition-theme-toggle/svelte` |
   | No framework                                 | `transition-theme-toggle/web`    |

3. Render `ThemeScript` in the `<head>` of the root layout. It is an inline script that applies the theme before the first paint. The file depends on the framework:

   | Framework            | File                        | Instructions                                  |
   | -------------------- | --------------------------- | --------------------------------------------- |
   | Next.js App Router   | `app/layout.tsx`            | [Next.js App Router](#nextjs-app-router)      |
   | Next.js Pages Router | `pages/_document.tsx`       | [Next.js Pages Router](#nextjs-pages-router)  |
   | React Router         | `app/root.tsx`              | Use the React example in the `Layout` export. |
   | TanStack Start       | `src/routes/__root.tsx`     | Use the React example in the shell component. |
   | Nuxt                 | `app/app.vue`               | [Nuxt](#nuxt)                                 |
   | SvelteKit            | `src/routes/+layout.svelte` | Use the Svelte example.                       |
   | Vite single-page app | `vite.config.ts`            | [Vite single-page app](#vite-single-page-app) |
   | No framework         | `index.html`                | [No framework](#no-framework)                 |

4. Render `ThemeToggle` where the button goes. Give it an `aria-label`. Put `ThemeIcon`, or your own content, inside it. Without a framework, use the `<transition-theme-toggle>` element with your own content.
5. Make the styles of the page follow the theme. See [Style the page](#style-the-page).

React example. The `<html>` element needs `suppressHydrationWarning`, because `ThemeScript` changes its attributes before hydration:

```tsx
import {
  ThemeIcon,
  ThemeScript,
  ThemeToggle,
} from 'transition-theme-toggle/react'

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

Keep the other elements that the framework puts in the document, such as `<Meta />`, `<HeadContent />`, and `<Scripts />`.

The Preact, Solid, Vue, Svelte, and Astro entries export the same three components with the same props. Preact and Solid use the JSX above without `suppressHydrationWarning`.

Svelte:

```svelte
<script lang="ts">
  import {
    ThemeIcon,
    ThemeScript,
    ThemeToggle,
  } from 'transition-theme-toggle/svelte'
</script>

<svelte:head>
  <ThemeScript />
</svelte:head>

<ThemeToggle animation="ripple" aria-label="Toggle theme">
  <ThemeIcon />
</ThemeToggle>
```

Astro:

```astro
---
import {
  ThemeIcon,
  ThemeScript,
  ThemeToggle,
} from 'transition-theme-toggle/astro'
---

<html lang="en">
  <head>
    <ThemeScript />
  </head>
  <body>
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
  </body>
</html>
```

### Next.js App Router

Use the React example in `app/layout.tsx`.

`app/layout.tsx` is a Server Component, and a Server Component cannot pass a function as a prop. For [your own animation](#write-your-own-animation), render `ThemeToggle` in a file that starts with `'use client'`.

### Next.js Pages Router

Render `ThemeScript` in `pages/_document.tsx`. Render `ThemeToggle` in a page or in `pages/_app.tsx`, not in `pages/_document.tsx`:

```tsx
import { Head, Html, Main, NextScript } from 'next/document'
import { ThemeScript } from 'transition-theme-toggle/react'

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

### Nuxt

Add the script to the `<head>` with `useHead()` and `themeScript`. Do not use `ThemeScript` inside the `<Head>` component, because Nuxt renders it in the `<body>`:

```vue
<script setup lang="ts">
import { themeScript } from 'transition-theme-toggle'
import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/vue'

useHead({ script: [{ innerHTML: themeScript }] })
</script>

<template>
  <ThemeToggle animation="ripple" aria-label="Toggle theme">
    <ThemeIcon />
  </ThemeToggle>
  <NuxtPage />
</template>
```

### Vite single-page app

Use this for a React, Vue, Svelte, Preact, or Solid app that Vite serves from `index.html`, without a framework that renders the `<head>`. Do not use `ThemeScript`. Add `themeScript` to `index.html` with a plugin, and keep the other plugins of the project:

```ts
// vite.config.ts
import react from '@vitejs/plugin-react'
import { themeScript } from 'transition-theme-toggle'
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

Then render only `ThemeToggle` and `ThemeIcon` in the app:

```tsx
import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/react'

export default function App() {
  return (
    <ThemeToggle animation="ripple" aria-label="Toggle theme">
      <ThemeIcon />
    </ThemeToggle>
  )
}
```

### No framework

`transition-theme-toggle/web` exports `registerCustomElement`, and no `ThemeScript` or `ThemeIcon`. The custom element has the `button` role and works with the keyboard:

```html
<transition-theme-toggle animation="ripple" aria-label="Toggle theme">
  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme-toggle/web'

  registerCustomElement()
</script>
```

A module script runs after the page is parsed, so the page can flash. To prevent this, put the value of `themeScript` from `transition-theme-toggle` in an inline `<script>` in the `<head>`. With Vite, use the `theme-script` plugin of the [Vite single-page app](#vite-single-page-app) section.

## Style the page

The package does not style the page. It sets three things on the `<html>` element, and the styles of the project must use one of them:

- The `dark` class, in the dark theme only.
- The `data-theme` attribute: `"light"` or `"dark"`.
- The `color-scheme` style: `light` or `dark`. The CSS `light-dark()` function follows it.

```css
:root {
  --background: white;
  --text: black;
}

.dark {
  --background: black;
  --text: white;
}
```

With Tailwind CSS, this configuration is required. By default, the `dark:` variant follows the `prefers-color-scheme` media query and ignores the toggle:

- Tailwind CSS 4: add `@custom-variant dark (&:where(.dark, .dark *));` after `@import 'tailwindcss';` in the main CSS file.
- Tailwind CSS 3: set `darkMode: 'class'` in the Tailwind configuration file.

If the project already has its own theme logic (a script that reads `localStorage`, a `next-themes` provider, a `prefers-color-scheme` media query in CSS), remove it or replace it. Two sources of the theme make the page flash.

## Use your own icon

`ThemeIcon` renders a sun in the light theme and a moon in the dark theme. Its size is `1em` and its color is `currentColor`, so the `font-size` and `color` of the button change it.

To use other icons, do not render `ThemeIcon`. Render both icons inside `ThemeToggle`, and hide one of them with CSS that follows the `dark` class. Do not select the icon with `useDisplayTheme()`, because the server does not know the theme of the user:

```tsx
<ThemeToggle aria-label="Toggle theme">
  <Sun className="icon-light" />
  <Moon className="icon-dark" />
</ThemeToggle>
```

```css
:root.dark .icon-light,
:root:not(.dark) .icon-dark {
  display: none;
}
```

With Tailwind CSS, use the classes `dark:hidden` on the light icon and `hidden dark:block` on the dark icon instead of this CSS.

## How the theme is stored

- The user preference is `"light"`, `"dark"`, or `"system"`. The default is `"system"`, which follows the `prefers-color-scheme` media query.
- `"light"` and `"dark"` are saved in `localStorage` under the key `theme-toggle`. `"system"` removes the key.
- A toggle switches the page between light and dark. When the new theme equals the system theme, the preference goes back to `"system"`.
- The page follows changes of the system theme and changes from other tabs.

## Animations

The `animation` prop takes one of these names: `ripple` (default), `circle`, `mosaic`, `sweep`, `wipe`, `diagonal`, `blur`, `zoom`, `fade`, `diamond`, `hexagon`, `square`, `split`, `scanline`, `sparkle`, `heart`, `clock`, `none`. The code of an animation loads on demand.

To change how an animation plays, pass an object with its `name` and options:

```tsx
<ThemeToggle animation={{ name: 'circle', reverse: true, duration: 800 }} />
```

| Option     | Animations                                                         | Description                                                                                                                                                        |
| ---------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `duration` | All except `fade` and `none`                                       | The duration in milliseconds.                                                                                                                                      |
| `easing`   | All except `fade` and `none`                                       | The CSS easing function.                                                                                                                                           |
| `reverse`  | All except `blur`, `fade`, and `none`                              | Plays the animation backward: a shape closes over the old theme, and `zoom` zooms out.                                                                             |
| `origin`   | All except `sweep`, `wipe`, `diagonal`, `blur`, `fade`, and `none` | The point where the animation starts: `"pointer"` or `"center"` (of the page). The default is `"center"` for `sparkle` and `zoom`, and `"pointer"` for the others. |

In a Vue template, bind the object: `:animation="{ name: 'circle', reverse: true }"`. On the custom element, the `animation` attribute takes a name, or the object as JSON: `animation='{"name":"circle","reverse":true}'`.

A browser without the View Transition API changes the theme at once, without an animation.

## Write your own animation

An animation is a function. It receives `{ width, height, x, y }` in pixels: the size of the page, and the point where the user triggered the toggle. It returns the keyframes and the timing of the old theme layer, the new theme layer, or both, in the format of [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate). The new layer is on top of the old layer.

```ts
import type { TransitionAnimation } from 'transition-theme-toggle'

export const drop: TransitionAnimation = ({ height }) => ({
  new: {
    keyframes: { transform: [`translateY(-${height}px)`, 'translateY(0)'] },
    duration: 400,
    easing: 'ease-out',
  },
})
```

- Each layer takes `keyframes`, `duration` (milliseconds), and the optional `easing` and `direction`.
- A function that returns `{}` changes the theme at once.
- Pass the function as the `animation` prop: `<ThemeToggle animation={drop} />`. On the custom element, set the `animation` property: `element.animation = drop`.
- The Astro `ThemeToggle` takes a name or an object only. For your own function in Astro, render a `<button>` and call `handleToggleClick` in a `click` listener:

  ```astro
  <button type="button" id="theme-toggle" aria-label="Toggle theme">Toggle</button>

  <script>
    import { handleToggleClick } from 'transition-theme-toggle'

    import { drop } from './drop'

    const toggle = document.getElementById('theme-toggle')
    toggle?.addEventListener('click', (event) => {
      handleToggleClick(event, drop)
    })
  </script>
  ```

## Read and set the theme in code

The framework entries, except Astro, export `useTheme()` and `useDisplayTheme()`. `useTheme()` gives the preference (`"light"`, `"dark"`, or `"system"`). `useDisplayTheme()` gives the theme that the page shows (`"light"` or `"dark"`).

| Entry         | Return value                                  |
| ------------- | --------------------------------------------- |
| React, Preact | The value.                                    |
| Vue           | A read-only ref.                              |
| Solid         | An accessor.                                  |
| Svelte        | An object with a reactive `current` property. |

On the server and until the component mounts, the preference is `"system"` and the display theme is `"light"`. Do not render theme-dependent markup from these values on the server. Use CSS that follows the `dark` class instead.

The `transition-theme-toggle` entry exports functions that work without a framework:

| Function                                          | Description                                                                                     |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `getTheme()`                                      | Returns the preference.                                                                         |
| `getDisplayTheme()`                               | Returns the theme that the page shows.                                                          |
| `setTheme(theme)`                                 | Saves the preference and applies it, without an animation.                                      |
| `toggleTheme()`                                   | Toggles between light and dark, without an animation.                                           |
| `setThemeAt(theme, clientX, clientY, animation?)` | Sets the theme. Plays an animation from the point when the page changes between light and dark. |
| `toggleThemeAt(clientX, clientY, animation?)`     | Toggles the theme with an animation that starts at the point.                                   |
| `handleToggleClick(event, animation?)`            | A `click` listener that toggles the theme with an animation.                                    |
| `subscribeThemeChange(callback)`                  | Calls the callback when the theme changes. Returns an unsubscribe function.                     |
| `preloadAnimation(name)`                          | Downloads a built-in animation ahead of the first toggle.                                       |

For a control with three choices (light, dark, system), call `setThemeAt(theme, event.clientX, event.clientY)` from the `click` listener of each choice, and read the active choice with `useTheme()`.

## Content Security Policy

`ThemeScript` renders an inline script. With a `script-src` directive that blocks inline scripts, pass a `nonce` prop to `ThemeScript`, or add `themeScriptHash` from `transition-theme-toggle` to the directive, in single quotes: `script-src 'self' '${themeScriptHash}'`.

`ThemeIcon` holds an inline `<style>` element. With a `style-src` directive that blocks inline styles, [use your own icon](#use-your-own-icon) and put its CSS in a stylesheet.

## Verify

1. Load the page with JavaScript on. The `<html>` element has the `data-theme` attribute before the first paint, and the page does not flash on reload in the dark theme.
2. Click the toggle. The page changes theme with the animation, and the `dark` class changes on the `<html>` element.
3. Reload the page. The theme stays.
