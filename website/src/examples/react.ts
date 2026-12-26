import { importAnimation, openToggle, type Template } from './lines.ts'

export const nextLayout: Template = () => [
  `import { ThemeScript } from 'transition-theme-toggle/react'

import { ThemeButton } from './theme-button'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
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

import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/react'
`,
  importAnimation(animation),
  !animation.preset && ``,
  `export function ThemeButton() {
  return (`,
  openToggle(animation, '    '),
  `      <ThemeIcon />
    </ThemeToggle>
  )
}`,
]

export const reactRouterRoot: Template = (animation) => [
  `import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/react'
`,
  importAnimation(animation),
  !animation.preset && ``,
  `export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <Meta />
        <Links />
      </head>
      <body>`,
  openToggle(animation, '        '),
  `          <ThemeIcon />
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
import { ThemeIcon, ThemeScript, ThemeToggle } from 'transition-theme-toggle/react'
`,
  importAnimation(animation, '..'),
  !animation.preset && ``,
  `export const Route = createRootRoute({ shellComponent: RootDocument })

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <HeadContent />
      </head>
      <body>`,
  openToggle(animation, '        '),
  `          <ThemeIcon />
        </ThemeToggle>
        {children}
        <Scripts />
      </body>
    </html>
  )
}`,
]
