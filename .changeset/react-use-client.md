---
'transition-theme-toggle': patch
---

The `transition-theme-toggle/react` entry now has the `'use client'` directive, so a Next.js Server Component such as `app/layout.tsx` can render `ThemeScript`, `ThemeToggle`, and `ThemeIcon`.
