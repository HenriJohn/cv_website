import { defineConfig } from 'vite'

// Served from https://henrijohn.github.io/cv_website/ on GitHub Pages.
export default defineConfig({
  base: '/cv_website/',
  build: {
    // three.js is loaded on demand when the 3D section nears the viewport.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: { site: 'index.html', cv: 'cv.html' },
    },
  },
})
