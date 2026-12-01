import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the same build works at a domain root (Netlify) or under a sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        // keep the heavy 3D runtime in its own cacheable chunk, loaded after first paint
        manualChunks: (id) => (id.includes('node_modules/three') || id.includes('@react-three') ? 'three' : undefined),
      },
    },
  },
})
