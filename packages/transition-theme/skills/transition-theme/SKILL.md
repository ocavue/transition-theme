---
name: transition-theme
description: Add a light and dark theme toggle with an animated view transition to a web page, with the transition-theme npm package. Use when you add or change a theme toggle, dark mode, or a theme transition animation in an Astro, React, Next.js, React Router, TanStack Start, Preact, Vue, Nuxt, Solid, Svelte, SvelteKit, or plain HTML project.
---

# transition-theme

## Add the toggle

1. Install `transition-theme` with the package manager of the project.
2. Put the theme script in the `<head>`, so that the theme applies before the first paint.
3. Render `ThemeToggle` with an `aria-label`, and `ThemeIcon` inside it.
4. [Make the styles follow the theme](#style-the-page).
5. Remove other theme logic, such as `next-themes`, a script that reads `localStorage`, or a `prefers-color-scheme` media query. Two sources of the theme make the page flash.

Import `ThemeScript`, `ThemeToggle`, and `ThemeIcon` from the entry of the framework:

| Framework            | Entry                                                                | Where the script goes                                                                              |
| -------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Next.js App Router   | `transition-theme/react`                                             | `ThemeScript` in `app/layout.tsx`                                                                  |
| Next.js Pages Router | `transition-theme/react`                                             | `ThemeScript` in the `<Head>` of `pages/_document.tsx`. `ThemeToggle` goes in a page or `_app.tsx` |
| React Router         | `transition-theme/react`                                             | `ThemeScript` in the `Layout` export of `app/root.tsx`                                             |
| TanStack Start       | `transition-theme/react`                                             | `ThemeScript` in the shell component of `src/routes/__root.tsx`                                    |
| Astro                | `transition-theme/astro`                                             | `ThemeScript` in the layout                                                                        |
| SvelteKit            | `transition-theme/svelte`                                            | `ThemeScript` in the `<svelte:head>` of `src/routes/+layout.svelte`                                |
| Nuxt                 | `transition-theme/vue`                                               | [`useHead()`](#nuxt) in `app/app.vue`                                                              |
| Vite single-page app | `transition-theme/` + `react`, `preact`, `vue`, `solid`, or `svelte` | [A plugin](#vite-single-page-app) in `vite.config.ts`                                              |
| No framework         | `transition-theme/web`                                               | [An inline script](#no-framework)                                                                  |

React example. `<html>` needs `suppressHydrationWarning`, because the script changes its attributes before hydration. Keep the other elements of the document, such as `<Meta />` and `<Scripts />`:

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

### Nuxt

Do not use `ThemeScript`: inside the `<Head>` component, Nuxt renders it in the `<body>`.

```ts
import { themeScript } from 'transition-theme'

useHead({ script: [{ innerHTML: themeScript }] })
```

### Vite single-page app

Do not use `ThemeScript`. Add this plugin to the plugins of the project:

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

### No framework

The `web` entry has a custom element, and no `ThemeScript` or `ThemeIcon`:

```html
<transition-theme-toggle animation="ripple" aria-label="Toggle theme">
  Toggle
</transition-theme-toggle>

<script type="module">
  import { registerCustomElement } from 'transition-theme/web'

  registerCustomElement()
</script>
```

Put the value of `themeScript` from `transition-theme` in an inline `<script>` in the `<head>`. With Vite, use the plugin above.

## Style the page

The package sets three things on `<html>`. Use one of them in the styles:

- The `dark` class, in the dark theme only.
- `data-theme="light"` or `data-theme="dark"`.
- The `color-scheme` style, which the CSS `light-dark()` function follows.

Tailwind CSS needs configuration, because `dark:` follows the system theme by default:

- Version 4: add `@custom-variant dark (&:where(.dark, .dark *));` to the main CSS file.
- Version 3: set `darkMode: 'class'`.

## Use your own icon

`ThemeIcon` is `1em` wide and uses `currentColor`. To replace it, render both icons and hide one with CSS:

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

## Animations

`animation` takes a name: `ripple` (default), `circle`, `mosaic`, `sweep`, `wipe`, `diagonal`, `blur`, `zoom`, `fade`, `diamond`, `hexagon`, `square`, `split`, `scanline`, `sparkle`, `heart`, `clock`, `liquid-fill`, `liquid-pools`, `polka-dots`, `sonar-ping`, `venetian-blinds`, `wave-blinds`, `xor-discs`, `halftone-wave`, `bubble-pop`, `zipper`, `eye-blink`, `page-turn`, `whip-pan`, `card-flip`, `cube-turn`, or `none`.

To set options, pass an object:

- JSX, Astro, and Svelte: `animation={{ name: 'circle', duration: 800 }}`
- Vue: `:animation="{ name: 'circle', duration: 800 }"`
- Custom element, as JSON: `animation='{"name":"circle","duration":800}'`

| Option     | Value                                                                                                                | Supported by                                                                                                                                                       |
| ---------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `duration` | Milliseconds                                                                                                         | All except `fade` and `none`                                                                                                                                       |
| `easing`   | A CSS easing function                                                                                                | All except `fade` and `none`                                                                                                                                       |
| `reverse`  | `true` plays the animation backward                                                                                  | All except `blur`, `eye-blink`, `fade`, and `none`                                                                                                                 |
| `origin`   | `"pointer"` or `"center"` of the page. Default: `"center"` for `polka-dots`, `sparkle`, and `zoom`, else `"pointer"` | `ripple`, `circle`, `mosaic`, `zoom`, `diamond`, `hexagon`, `square`, `split`, `scanline`, `sparkle`, `heart`, `clock`, `liquid-pools`, `polka-dots`, `sonar-ping` |

A browser without the View Transition API changes the theme at once.

### Write your own animation

Pass a function as `animation`. It receives the page size and the click point in pixels, and returns [`Element.animate()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate) keyframes for the `old` layer, the `new` layer (on top), or both. Each layer takes `keyframes`, `duration`, `easing`, and `direction`.

```ts
import type { TransitionAnimation } from 'transition-theme'

export const drop: TransitionAnimation = ({ width, height, x, y }) => ({
  new: {
    keyframes: { transform: [`translateY(-${height}px)`, 'translateY(0)'] },
    duration: 400,
    easing: 'ease-out',
  },
})
```

- Next.js App Router: render `ThemeToggle` in a `'use client'` file. A Server Component cannot pass a function.
- Custom element: set the property, `element.animation = drop`.
- Astro: `ThemeToggle` does not take a function. Render your own `<button>`, and call `handleToggleClick(event, drop)` in a `click` listener in a `<script>`.

## Read and set the theme

The preference is `"light"`, `"dark"`, or `"system"` (default). The display theme is what the page shows: `"light"` or `"dark"`. `localStorage` holds the preference under `theme-toggle`, and `"system"` removes the key. A toggle that lands on the system theme sets the preference to `"system"`. The page follows changes of the system theme and of other tabs.

Every framework entry except Astro exports `useTheme()` (the preference) and `useDisplayTheme()`. They return a value in React and Preact, a read-only ref in Vue, an accessor in Solid, and an object with `current` in Svelte. On the server and until the component mounts, they give `"system"` and `"light"`, so use CSS for markup that depends on the theme.

`transition-theme` exports functions for any framework:

- `getTheme()`, `getDisplayTheme()`
- `setTheme(theme)`, `toggleTheme()`: no animation.
- `setThemeAt(theme, clientX, clientY, animation?)`, `toggleThemeAt(clientX, clientY, animation?)`: the animation starts at the point.
- `handleToggleClick(event, animation?)`: a `click` listener.
- `subscribeThemeChange(callback)`: returns an unsubscribe function.
- `preloadAnimation(name)`: downloads a built-in animation before the first toggle.

For a light, dark, and system control, call `setThemeAt(theme, event.clientX, event.clientY)` on click, and read the active choice with `useTheme()`.

## Content Security Policy

- `script-src`: pass a `nonce` prop to `ThemeScript`, or allow the hash: `'${themeScriptHash}'` from `transition-theme`, in single quotes.
- `style-src`: `ThemeIcon` has an inline `<style>`. If the policy blocks it, [use your own icon](#use-your-own-icon).

## Verify

1. Reload in the dark theme. `<html>` has `data-theme` before the first paint, and the page does not flash.
2. Click the toggle. The animation plays, and the `dark` class changes on `<html>`.
3. Reload. The theme stays.
