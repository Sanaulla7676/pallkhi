import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  // Multi-page app: declare all HTML entry points
  build: {
    rollupOptions: {
      input: {
        main:      resolve(__dirname, 'index.html'),
        about:     resolve(__dirname, 'about.html'),
        menu:      resolve(__dirname, 'menu.html'),
        signature: resolve(__dirname, 'signature.html'),
        dining:    resolve(__dirname, 'dining.html'),
        celebrity: resolve(__dirname, 'celebrity.html'),
        awards:    resolve(__dirname, 'awards.html'),
      }
    }
  },
  // Serve files in /public at root
  publicDir: 'public',
})
