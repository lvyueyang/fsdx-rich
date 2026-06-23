import { defineConfig } from '@rslib/core'

export default defineConfig({
  source: {
    entry: {
      index: './src/index.ts',
    },
  },
  lib: [
    {
      format: 'esm',
      syntax: 'es2020',
      bundle: true,
      dts: true,
    },
    {
      format: 'cjs',
      syntax: 'es2020',
      bundle: true,
    },
  ],
  output: {
    target: 'web',
    externals: [/^@tiptap\//],
  },
})
