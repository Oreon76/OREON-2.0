import { reactRouter } from '@react-router/dev/vite'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import { normalizeBase } from './scripts/base-path'

export default defineConfig({
  base: normalizeBase(),
  plugins: [reactRouter()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./app', import.meta.url)),
    },
  },
})
