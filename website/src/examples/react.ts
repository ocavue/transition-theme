import { importAnimation, openToggle, type Template } from './lines.ts'

export const nextLayout: Template = () => [
  `import { ThemeScript } from 'transition-theme/react'

import { ThemeButton } from './theme-button'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* [!code highlight:start] */}
        <ThemeScript />
        {/* [!code highlight:end] */}
      </head>
      <body>
        <ThemeButton />
        {children}
      </body>
    </html>
  )
}`,
]

export const nextButton: Template = (animation) => [
  `'use client'

import { ThemeIcon, ThemeToggle } from 'transition-theme/react'
`,
  importAnimation(animation),
  !animation.preset && ``,
  `export function ThemeButton() {
  return (
    // [!code highlight:start]`,
  openToggle(animation, '    '),
  `    {/* [!code highlight:end] */}
      <ThemeIcon />
    </ThemeToggle>
  )
}`,
]

export const reactRouterRoot: Template = (animation) => [
  `import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/react'
`,
  importAnimation(animation),
  !animation.preset && ``,
  `export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* [!code highlight:start] */}
        <ThemeScript />
        {/* [!code highlight:end] */}
        <Meta />
        <Links />
      </head>
      <body>
        {/* [!code highlight:start] */}`,
  openToggle(animation, '        '),
  `        {/* [!code highlight:end] */}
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
}`,
]

export const tanstackRoot: Template = (animation) => [
  `import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme/react'
`,
  importAnimation(animation, '..'),
  !animation.preset && ``,
  `export const Route = createRootRoute({ shellComponent: RootDocument })

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* [!code highlight:start] */}
        <ThemeScript />
        {/* [!code highlight:end] */}
        <HeadContent />
      </head>
      <body>
        {/* [!code highlight:start] */}`,
  openToggle(animation, '        '),
  `        {/* [!code highlight:end] */}
          <ThemeIcon />
        </ThemeToggle>
        {children}
        <Scripts />
      </body>
    </html>
  )
}`,
]
