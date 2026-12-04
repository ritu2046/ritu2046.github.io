import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { projectRoutes } from './src/data/projectRoutes.js'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

const htmlEntries = [
  fileURLToPath(new URL('./index.html', import.meta.url)),
  ...projectRoutes.map(({ slug }) =>
    fileURLToPath(
      new URL(`./projects/${slug}/index.html`, import.meta.url),
    ),
  ),
]

export default defineConfig({
  plugins: [react()],

  appType: 'mpa',

  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    fs: {
      strict: true,
      allow: [projectRoot],
    },
  },

  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    emptyOutDir: true,
    rolldownOptions: {
      input: htmlEntries,
    },
  },
})
