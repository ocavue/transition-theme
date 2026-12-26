# transition-theme-toggle

This package is now [`transition-theme`](https://www.npmjs.com/package/transition-theme). Version 0.4.0 and later contain no code.

## Migration

1. Replace the package:

   ```bash
   npm uninstall transition-theme-toggle
   npm install transition-theme
   ```

2. Replace the package name in your imports:

   ```diff
   - import { ThemeToggle } from 'transition-theme-toggle/react'
   + import { ThemeToggle } from 'transition-theme/react'
   ```

The API is the same. The `<transition-theme-toggle>` custom element keeps its name.

**[See the documentation →](https://transition-theme.ocavue.com)**

## License

MIT
