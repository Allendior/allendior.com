import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// @ts-expect-error -- package ships no type declarations
import prefixer from 'postcss-prefix-selector'

// Builds the 3D homepage into Hugo's static folder: static/hero3d/
// Hugo's layouts/index.html loads /hero3d/hero3d.js + /hero3d/hero3d.css
// and provides <div id="hero3d"> for it to mount into.
export default defineConfig({
  base: '/hero3d/',
  plugins: [react()],
  server: { host: true, port: 5173 },
  css: {
    postcss: {
      plugins: [
        // Scope every rule to #hero3d so the app's styles never leak into the
        // Hugo header, footer, or other pages. Global resets map onto the container.
        prefixer({
          prefix: '#hero3d',
          transform(prefix: string, selector: string, prefixed: string) {
            if ([':root', 'html', 'body', '#root'].includes(selector)) return prefix
            if (selector === '*') return `${prefix} *`
            return prefixed
          },
        }),
      ],
    },
  },
  build: {
    outDir: '../static/hero3d',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'hero3d.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (info) => (info.names?.[0]?.endsWith('.css') ? 'hero3d.css' : 'assets/[name]-[hash][extname]'),
      },
    },
  },
})
