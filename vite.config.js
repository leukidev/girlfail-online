import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss()],
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  input: {
    main: resolve(import.meta.dirname, 'index.html'),
    seizeguard: resolve(import.meta.dirname, 'seizeguard.html')
  },
})
