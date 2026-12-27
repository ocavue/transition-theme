import { importAnimation, openToggle, type Template } from './lines.ts'

export function jsxApp(entry: 'react' | 'preact' | 'solid'): Template {
  return (animation) => [
    `import { ThemeIcon, ThemeToggle } from 'transition-theme/${entry}'
`,
    importAnimation(animation),
    !animation.preset && ``,
    `export default function App() {
  return (
    // [!code highlight:start]`,
    openToggle(animation, '    '),
    `    {/* [!code highlight:end] */}
      <ThemeIcon />
    </ThemeToggle>
  )
}`,
  ]
}
