import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // three.js (~540 kB) sits in its own chunk that only loads with the hero 3D model.
  build: { chunkSizeWarningLimit: 600 },
})
