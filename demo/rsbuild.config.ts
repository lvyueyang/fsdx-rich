import { defineConfig } from '@rsbuild/core'

export default defineConfig({
  source: {
    entry: {
      index: './demo/index.ts',
    },
  },
  html: {
    template: './demo/index.html',
    title: 'FSdx Rich Editor Demo',
  },
  output: {
    distPath: {
      root: 'dist-demo',
    },
  },
  server: {
    port: 3001,
  },
})
