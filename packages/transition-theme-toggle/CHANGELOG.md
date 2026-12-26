# transition-theme-toggle

## 0.4.0

### Minor Changes

- c2a98fa: This package is deprecated. Please use [`transition-theme`](https://www.npmjs.com/package/transition-theme) instead.

## 0.3.0

### Minor Changes

- 8ab01d7: The `origin` option now works with more animations, and the `reverse` option works with `zoom`.

### Patch Changes

- bd800d8: The `transition-theme-toggle/react` entry now has the `'use client'` directive, so a Next.js Server Component such as `app/layout.tsx` can render `ThemeScript`, `ThemeToggle`, and `ThemeIcon`.
- 8ab01d7: `ThemeIcon` now shows its icon inside an element that has the `dark` class in the light theme.

## 0.2.0

### Minor Changes

- be30ac1: A custom animation is now a function that returns keyframes: `TransitionAnimation` receives the page size and the trigger point, and returns an `AnimationSpec` for the old and new theme layers. It no longer receives `update`. The modules under `transition-theme-toggle/presets/*` export such functions.

### Patch Changes

- 5c56e76: The package now ships an agent skill at `skills/transition-theme-toggle/SKILL.md`. It tells an AI coding agent how to add the toggle to a project.

## 0.1.0

### Minor Changes

- e9ba52b: Initial release.
