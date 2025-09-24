import { readFileSync } from 'node:fs'

import { defineConfig } from 'tsup'

const package_ = JSON.parse(
  readFileSync(new URL('package.json', import.meta.url), 'utf8'),
)

export default defineConfig([
  {
    define: {
      __PACKAGE_VERSION__: JSON.stringify(package_.version),
    },
    dts: true,
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    sourcemap: true,
  },
])
