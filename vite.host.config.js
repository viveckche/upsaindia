import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Hosting build: `npx vite build --config vite.host.config.js`
// Emits dist-host/ with index.html plus hashed files in assets/.
// Paths are relative (base './'), so the folder works at a domain root or in a subfolder.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'dist-host', emptyOutDir: true },
})
