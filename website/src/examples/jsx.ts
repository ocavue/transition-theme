import { importAnimation, openToggle, type Template } from './lines.ts'

export function jsxApp(entry: 'react' | 'preact' | 'solid'): Template {
  return (animation) => [
    `import { ThemeIcon, ThemeToggle } from 'transition-theme-toggle/${entry}'
`,
    importAnimation(animation),
    !animation.preset && ``,
    `export default function App() {
  return (`,
    openToggle(animation, '    '),
    `      <ThemeIcon />
    </ThemeToggle>
  )
}`,
  ]
}
